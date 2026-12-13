// Vercel funkcija: prima upit s obrasca na kontakt.html i šalje ga e-poštom preko Resenda.
//
// Varijable okruženja (Vercel → projekt → Settings → Environment Variables):
//   RESEND_API_KEY  obavezno, API ključ iz Resenda (isti način kao kod Stolarije Tukara)
//   MAIL_TO         neobavezno, primatelj upita (zadano: kamenagatic@gmail.com)
//   MAIL_FROM       neobavezno, pošiljatelj. Domena mora biti potvrđena u Resendu
//                   (zadano: Kamen Dizajn <upit@kamendizajn.hr>)

const TO = process.env.MAIL_TO || 'kamenagatic@gmail.com';
const FROM = process.env.MAIL_FROM || 'Kamen Dizajn <upit@kamendizajn.hr>';

const USLUGE = { stubiste: 'Stubište', kuhinja: 'Kuhinja', unutarnje: 'Unutarnje površine', vanjske: 'Vanjske površine', groblje: 'Groblje', drugo: 'Nešto drugo' };
const GDJE = { unutra: 'Unutra', vani: 'Vani', oboje: 'Unutra i vani' };
const NACIN = { poziv: 'Poziv', whatsapp: 'WhatsApp', email: 'E-mail' };
const TIPOVI = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/heic': 'heic', 'image/heif': 'heif', 'application/pdf': 'pdf' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEL_RE = /^[+\d][\d\s/().-]{5,24}$/;
const MAX_PRILOGA = 8;
const MAX_UKUPNO = 3.4 * 1024 * 1024; // Vercel prima najviše 4,5 MB po zahtjevu, a base64 dodaje trećinu

// Sprječava ubacivanje HTML-a u e-mail
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const jedanRed = (v) => String(v).replace(/[\r\n]+/g, ' ').trim();
const tekst = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Bez JavaScripta obrazac se šalje kao običan POST: tada vraćamo kratku HTML stranicu umjesto JSON-a
function odgovor(req, res, status, poruka) {
  const json = String(req.headers['content-type'] || '').includes('application/json');
  if (json) return res.status(status).json(status === 200 ? { success: true } : { error: poruka });
  const naslov = status === 200 ? 'Hvala, upit je zaprimljen.' : 'Slanje nije uspjelo.';
  const opis = status === 200 ? 'Javit ćemo vam se na način koji ste odabrali.' : esc(poruka);
  res.status(status).setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(`<!DOCTYPE html><html lang="hr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${naslov} | Kamen Dizajn</title><body style="font-family:system-ui,sans-serif;max-width:36em;margin:15vh auto;padding:0 20px;line-height:1.6"><h1 style="font-size:1.6rem">${naslov}</h1><p>${opis}</p><p><a href="/kontakt.html">Natrag na stranicu</a></p></body></html>`);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }

  // Zamka za spam robote: ljudi ne vide polje "website" i ne ispune obrazac u manje od 4 sekunde.
  // Robotu glumimo uspjeh da ne pokušava ponovno.
  if (b.website || (b.elapsed !== undefined && Number(b.elapsed) < 4000)) return odgovor(req, res, 200);

  const usluga = USLUGE[b.usluga];
  const ime = jedanRed(tekst(b.ime, 120));
  const telefon = jedanRed(tekst(b.telefon, 40));
  const email = jedanRed(tekst(b.email, 200));
  const mjesto = jedanRed(tekst(b.mjesto, 100));
  const kamen = jedanRed(tekst(b.kamen, 60));
  const gdje = GDJE[b.gdje] || '';
  const nacin = NACIN[b.nacin] || NACIN.poziv;
  const opis = tekst(b.opis, 5000);
  const privola = b.privola === true || b.privola === 'on' || b.privola === 'true';

  if (!usluga) return odgovor(req, res, 400, 'Odaberite vrstu posla.');
  if (!ime) return odgovor(req, res, 400, 'Upišite ime i prezime.');
  if (!TEL_RE.test(telefon)) return odgovor(req, res, 400, 'Broj telefona nije ispravan.');
  if (email && !EMAIL_RE.test(email)) return odgovor(req, res, 400, 'E-mail adresa nije ispravna.');
  if (!privola) return odgovor(req, res, 400, 'Potrebna je privola za korištenje podataka.');

  // Prilozi: fotografije (preglednik ih prije slanja smanji) i PDF
  const prilozi = [];
  const ulaz = Array.isArray(b.prilozi) ? b.prilozi : [];
  if (ulaz.length > MAX_PRILOGA) return odgovor(req, res, 400, `Najviše ${MAX_PRILOGA} datoteka po upitu.`);
  let ukupno = 0;
  for (const p of ulaz) {
    const vrsta = TIPOVI[p && p.type];
    const data = p && typeof p.data === 'string' ? p.data : '';
    if (!vrsta || !data || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return odgovor(req, res, 400, 'Neka od priloženih datoteka nije fotografija ni PDF.');
    ukupno += Math.floor((data.length * 3) / 4);
    if (ukupno > MAX_UKUPNO) return odgovor(req, res, 413, 'Priložene datoteke su zajedno prevelike. Pošaljite manje fotografija ili ih pošaljite WhatsAppom.');
    const osnova = jedanRed(tekst(p.name, 80)).replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N} _-]+/gu, '_') || 'prilog';
    prilozi.push({ filename: `${osnova}.${vrsta}`, content: data });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('RESEND_API_KEY nije postavljen');
    return odgovor(req, res, 500, 'Slanje trenutno nije moguće.');
  }

  const redovi = [
    ['Vrsta posla', esc(usluga)],
    ['Ime i prezime', esc(ime)],
    ['Telefon', `<a href="tel:${esc(telefon.replace(/[^\d+]/g, ''))}">${esc(telefon)}</a>`],
    ['E-mail', email ? `<a href="mailto:${esc(email)}">${esc(email)}</a>` : '—'],
    ['Javiti se', esc(nacin)],
    ['Mjesto', mjesto ? esc(mjesto) : '—'],
    ['Kamen', kamen ? esc(kamen) : '—'],
    ['Unutra ili vani', gdje ? esc(gdje) : '—'],
    ['Opis i mjere', opis ? esc(opis).replace(/\r?\n/g, '<br>') : '—'],
    ['Prilozi', prilozi.length ? `${prilozi.length} (u privitku)` : 'nema'],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#18181A">
<h2 style="margin:0 0 16px">Novi upit s web stranice</h2>
<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;max-width:640px">
${redovi.map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #e5e2dc;color:#6b6862;font-weight:600;white-space:nowrap">${k}</th><td style="border-bottom:1px solid #e5e2dc">${v}</td></tr>`).join('\n')}
</table>
<p style="color:#6b6862;font-size:13px">Poslano s obrasca za ponudu na stranici Kamen Dizajn.${email ? ' Odgovor na ovaj e-mail ide izravno kupcu.' : ''}</p>
</div>`;
  const text = [
    'Novi upit s web stranice', '',
    `Vrsta posla: ${usluga}`, `Ime i prezime: ${ime}`, `Telefon: ${telefon}`, `E-mail: ${email || '—'}`,
    `Javiti se: ${nacin}`, `Mjesto: ${mjesto || '—'}`, `Kamen: ${kamen || '—'}`, `Unutra ili vani: ${gdje || '—'}`,
    '', 'Opis i mjere:', opis || '—', '', `Prilozi: ${prilozi.length || 'nema'}`,
  ].join('\n');

  const poruka = {
    from: FROM,
    to: [TO],
    subject: `Upit: ${usluga} – ${ime}${mjesto ? `, ${mjesto}` : ''}`,
    html,
    text,
    ...(email ? { reply_to: email } : {}),
    ...(prilozi.length ? { attachments: prilozi } : {}),
  };

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(poruka),
    });
    if (!r.ok) {
      console.error('Resend greška', r.status, await r.text());
      return odgovor(req, res, 502, 'Slanje nije uspjelo. Pokušajte ponovno za minutu.');
    }
  } catch (err) {
    console.error('Resend nedostupan', err);
    return odgovor(req, res, 502, 'Slanje nije uspjelo. Pokušajte ponovno za minutu.');
  }
  return odgovor(req, res, 200);
}
