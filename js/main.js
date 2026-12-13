/* KAMEN DIZAJN — interakcije (bez vanjskih biblioteka) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Zaglavlje: rub nakon pomicanja */
  const header = $('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* Mobilni izbornik */
  const toggle = $('.nav-toggle');
  if (toggle) {
    const use = $('use', toggle);
    const setOpen = (open) => {
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Zatvori izbornik' : 'Otvori izbornik');
      use.setAttribute('href', open ? '#i-close' : '#i-menu');
    };
    toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('menu-open')));
    $$('.mobile-menu a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* Godina u podnožju */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* Stranice usluga: trenutna usluga u traci usluga mora biti vidljiva i na mobitelu */
  const curSub = $('.subnav a[aria-current="page"]');
  if (curSub) {
    const bar = curSub.parentElement;
    bar.scrollLeft += curSub.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - curSub.clientWidth) / 2;
  }

  /* Radovi: filtriranje */
  const filters = $$('.filter');
  const works = $$('.work');
  if (filters.length) {
    const apply = (btn) => {
      const cat = btn.dataset.filter;
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      works.forEach((w) => { w.hidden = !(cat === 'sve' || w.dataset.cat === cat); });
    };
    filters.forEach((btn) => {
      const cat = btn.dataset.filter;
      const n = cat === 'sve' ? works.length : works.filter((w) => w.dataset.cat === cat).length;
      const c = $('.count', btn);
      if (c) c.textContent = n;
      btn.addEventListener('click', () => {
        apply(btn);
        history.replaceState(null, '', cat === 'sve' ? location.pathname : `#${cat}`);
      });
    });
    const pre = filters.find((b) => b.dataset.filter === location.hash.slice(1));
    if (pre) apply(pre);
  }

  /* Radovi: pregled projekta */
  const lb = $('#lightbox');
  if (lb && works.length) {
    const set = (id, v) => {
      const el = $(`#${id}`, lb);
      el.textContent = v || '';
      if (el.tagName === 'DD') el.parentElement.hidden = !v; // prazan podatak: sakrij redak
    };
    const big = $('#lb-img', lb);
    const thumbs = $('#lb-thumbs', lb);
    let gal = [];
    let cur = 0;
    let baseAlt = '';
    const show = (i) => {
      cur = (i + gal.length) % gal.length;
      big.src = gal[cur];
      big.alt = gal.length > 1 ? `${baseAlt} (${cur + 1}/${gal.length})` : baseAlt;
      $$('button', thumbs).forEach((b, j) => b.setAttribute('aria-current', String(j === cur)));
    };
    works.forEach((w) => w.addEventListener('click', (e) => {
      e.preventDefault();
      const d = w.dataset;
      gal = (d.gallery || w.getAttribute('href')).trim().split(/\s+/);
      baseAlt = $('img', w).alt;
      thumbs.innerHTML = '';
      thumbs.hidden = gal.length < 2;
      gal.forEach((src, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Fotografija ${i + 1} od ${gal.length}`);
        const t = document.createElement('img');
        t.src = src.replace(/-1200\.webp$/, '-640.webp');
        t.alt = '';
        b.append(t);
        b.addEventListener('click', () => show(i));
        thumbs.append(b);
      });
      show(0);
      set('lb-cat', d.catLabel);
      set('lb-title', d.title);
      set('lb-desc', d.desc);
      set('lb-kamen', d.kamen);
      set('lb-obrada', d.obrada);
      $('.lb-specs', lb).hidden = !d.kamen && !d.obrada;
      $('#lb-cta', lb).href = `kontakt.html?usluga=${encodeURIComponent(d.cat)}`;
      lb.showModal();
    }));
    lb.addEventListener('keydown', (e) => {
      if (gal.length < 2) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
    });
    $('.lb-close', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  }

  /* Kontakt: obrazac za ponudu */
  const form = $('#upit');
  if (form) {
    const u = new URLSearchParams(location.search).get('usluga');
    if (u) {
      const r = $$('input[name="usluga"]', form).find((i) => i.value === u);
      if (r) r.checked = true;
    }

    const drop = $('.drop', form);
    const fileInput = $('input[type="file"]', form);
    const list = $('.file-list', form);
    const renderFiles = () => {
      list.replaceChildren(...[...fileInput.files].map((f) => {
        const li = document.createElement('li');
        li.textContent = `${f.name} · ${(f.size / 1048576).toFixed(1)} MB`;
        return li;
      }));
    };
    fileInput.addEventListener('change', renderFiles);
    ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, () => drop.classList.add('is-over')));
    ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove('is-over')));

    /* Slanje upita: api/send.js (Vercel) šalje e-mail preko Resenda.
       Fotografije se prije slanja smanje na 1600 px (JPEG), jer poslužitelj prima najviše oko 4 MB. */
    const MAX_FILES = 8;
    const MAX_TOTAL = 3.2 * 1024 * 1024;
    const MAX_PDF = 2.5 * 1024 * 1024;
    const started = Date.now();
    const card = form.closest('.form-card');
    const btn = $('button[type="submit"]', form);
    const btnLabel = $('.btn-label', btn);
    const errBox = $('.form-error', form);
    const tel = $('a[href^="tel:"]');

    const toB64 = (blob) => new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(String(fr.result).split(',')[1] || '');
      fr.onerror = () => rej(new Error('Datoteku nije moguće pročitati.'));
      fr.readAsDataURL(blob);
    });
    const prepare = async (f) => {
      if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) {
        if (f.size > MAX_PDF) throw new Error(`PDF „${f.name}” je prevelik (najviše 2,5 MB). Pošaljite ga e-poštom ili WhatsAppom.`);
        return { name: f.name, type: 'application/pdf', data: await toB64(f) };
      }
      if (!f.type.startsWith('image/')) throw new Error(`Datoteka „${f.name}” nije fotografija ni PDF.`);
      let bmp;
      try { bmp = await createImageBitmap(f); } catch {
        // npr. HEIC u pregledniku koji ga ne zna otvoriti: male datoteke šaljemo kakve jesu
        if (f.size <= 1.5 * 1024 * 1024) return { name: f.name, type: f.type, data: await toB64(f) };
        throw new Error(`Fotografiju „${f.name}” ne možemo obraditi. Spremite je kao JPG ili je pošaljite WhatsAppom.`);
      }
      const sc = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * sc);
      c.height = Math.round(bmp.height * sc);
      const x = c.getContext('2d');
      x.fillStyle = '#fff';
      x.fillRect(0, 0, c.width, c.height);
      x.imageSmoothingQuality = 'high';
      x.drawImage(bmp, 0, 0, c.width, c.height);
      if (bmp.close) bmp.close();
      const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.8));
      return { name: f.name.replace(/\.[^.]+$/, '') + '.jpg', type: 'image/jpeg', data: await toB64(blob) };
    };
    const showError = (msg) => {
      errBox.textContent = msg + (tel ? ` Možete nas i nazvati: ${tel.textContent.trim()}.` : '');
      errBox.hidden = false;
      errBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const setBusy = (on) => {
      btn.disabled = on;
      form.setAttribute('aria-busy', String(on));
      btnLabel.textContent = on ? 'Šaljem…' : 'Pošalji upit';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      errBox.hidden = true;
      const data = {};
      new FormData(form).forEach((v, k) => { if (typeof v === 'string') data[k] = v.trim(); });
      data.privola = form.elements.privola.checked;
      data.elapsed = Date.now() - started;
      setBusy(true);
      try {
        const files = [...fileInput.files];
        if (files.length > MAX_FILES) throw new Error(`Odaberite najviše ${MAX_FILES} datoteka.`);
        data.prilozi = [];
        for (const f of files) data.prilozi.push(await prepare(f));
        const total = data.prilozi.reduce((s, p) => s + (p.data.length * 3) / 4, 0);
        if (total > MAX_TOTAL) throw new Error('Datoteke su zajedno prevelike. Pošaljite manje fotografija ili ih pošaljite WhatsAppom.');
        const r = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.success) throw new Error(j.error || 'Slanje nije uspjelo. Pokušajte ponovno.');
      } catch (err) {
        setBusy(false);
        showError(err instanceof TypeError ? 'Nema veze s poslužiteljem. Provjerite internet i pokušajte ponovno.' : err.message);
        return;
      }
      card.classList.add('is-sent');
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
