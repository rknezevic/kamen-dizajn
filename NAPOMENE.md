# KAMEN DIZAJN — dizajn web stranice

Statična stranica: `index.html` (Početna), `usluge.html` (pregled usluga), `radovi.html`, `kontakt.html`
i šest stranica usluga:
- `kamena-stubista.html`
- `kuhinjske-radne-ploce.html`
- `kameni-podovi-i-kupaonice.html`
- `vanjske-klupcice-i-terase.html`
- `nadgrobni-spomenici.html`
- `izrada-od-kamena-po-mjeri.html`

Tu su još `privatnost.html` (Pravila privatnosti) i `404.html`.
Otvara se izravno u pregledniku (dvoklik na `index.html`) ili preko lokalnog poslužitelja.

## Smjer dizajna
- **Boje:** grafit `#18181A`, topli kamen `#3A3835`, svijetli tekst `#EDE9E2`, mjed `#B8925A`.
  Svijetli kamen `#EDE9E2` za sekcije s više teksta (postupak, obrade, obrazac).
- **Logo:** originalni logo firme (`img/logo-kd.webp`, siva `#959595` na bijelom). Iz njega su izrađene sljedeće datoteke:
  - `img/logo-znak.png`: znak KD s čekićem na prozirnoj podlozi, u nešto svjetlijoj sivoj `#A3A3A3` radi kontrasta
    na tamnoj podlozi (≈ 7:1). Koristi se u zaglavlju i podnožju, a naziv „KAMEN DIZAJN" uz njega je tekst;
  - `img/logo-kamen-dizajn.png`: cijeli logo na bijelom, 600 × 600, za Google (strukturirani podaci);
  - ikone `favicon.ico`, `img/favicon-96.png` i `img/apple-touch-icon.png`: znak na grafitnoj podlozi;
  - slika za dijeljenje `img/og-kamen-dizajn.jpg`.
- **Font:** Archivo (Google Fonts), široki rez za naslove, normalni za tekst.
- **Motiv:** kote (mjerne linije) i oznake specifikacije na slikama (kamen · debljina · obrada).

## Privremeni sadržaj koji treba zamijeniti
- [x] Logo, telefon `095 517 5271` (i WhatsApp), e-mail `kamenagatic@gmail.com`, adresa `Ulica Vladimira Nazora 15,
      31431 Čepin` s linkom na Google karte, OIB `34811657843` i stranica „Pravila privatnosti" su upisani
- [x] Radno vrijeme potvrđeno: ponedjeljak – subota 8:00 – 16:00, nedjeljom zatvoreno. Nalazi se u podnožju,
      na Kontaktu i u JSON-LD skripti (`openingHoursSpecification`)
- [ ] Provjeriti s firmom podatke uz fotografije (vidi „Fotografije" niže)
- [ ] Nedostaju još fotografije kupaonice te radionice ili ekipe (spomenici, stubišta i kuhinja su dodani)
- [ ] Provjeriti s firmom tekstove na stranicama usluga, osobito odgovore u „Česta pitanja" (podno grijanje,
      impregnacija, kada se mjeri kuhinja i klupčice, suglasnost uprave groblja). Napisani su općenito i ispravno,
      ali firma ih treba potvrditi ili prilagoditi svojoj praksi
- [ ] Provjeriti s firmom: izmjera na terenu, uzorci u radionici, područje rada,
      „odgovaramo isti ili sljedeći radni dan", koje vrste kamena i obrade stvarno nude

## Fotografije
Fotografije u `img/foto/` preuzete su s Instagrama @kamen.dizajn ili ih je poslala firma (prosinac 2026.),
smanjene na 640 i 1200 px i spremljene kao WebP. Izvornici koje je firma poslala nisu mijenjani.
WebP je za oko 22 % manji od JPG-a. Slika za dijeljenje `img/og-kamen-dizajn.jpg` namjerno ostaje JPG
jer je društvene mreže i aplikacije za poruke najpouzdanije prikazuju.
Na `radovi.html` jedan rad odgovara jednoj objavi, a klik otvara sve fotografije te objave.
Uz slike je napisano samo ono što se na fotografiji vidi. Firma treba potvrditi:
- [ ] Vrstu kamena: svugdje piše „Granit", a kod LED stubišta kamen nije naveden
- [ ] Obradu (polirano) i debljinu: debljine nisu navedene
- Spomenici: na stranici je 12 fotografija s groblja (9 radova na `radovi.html`, 6 na `nadgrobni-spomenici.html`).
  Imena, godine i portreti pokojnika te natpisi sa susjednih grobova su **zamućeni**
  jer su to osobni podaci, a neki se odnose na žive osobe (npr. godina rođenja s praznim mjestom za godinu smrti).
  Ako obitelj pristane, može se staviti i nezamućena fotografija. Četiri spomenika (srce, ružičasta grobnica, plavi i ružičasti dvojni grob)
  nisu stavljena jer bi zamućenje prekrilo veći dio spomenika ili se vide imena s mnogo susjednih grobova
- [ ] Za spomenike, stubišta i kuhinju s fotografija firme vrsta kamena opisana je po izgledu („crni", „crveni",
      „plavo-sivi", „ružičasti", „svijetli" granit). Ako firma zna točan naziv kamena (npr. Absolute Black, Multicolor Red),
      može se upisati u `data-kamen` na `radovi.html`. Svijetle trake na gazištima vanjskog stubišta opisane su kao protuklizne: provjeriti
- „Postolje spomenika" je javni spomenik, a ne grob; zato je na kraju galerije spomenika
- [ ] Mjesto izvedbe: polje je uklonjeno jer nije poznato. Može se dopisati u opis rada (`data-desc`)
- [ ] „O nama" sad prikazuje lebdeće stubište. Fotografija radionice bila bi bolja
- Uzorci kamena (Početna → Kamen) i presjek klupčice (`vanjske-klupcice-i-terase.html`) ostaju crteži
- Nova fotografija: spremiti je u WebP formatu (kvaliteta ~80, npr. besplatnim alatom squoosh.app) kao
  `img/foto/<ime>-640.webp` i `img/foto/<ime>-1200.webp`, zatim kopirati postojeći
  `<img … srcset="…">` i promijeniti ime i `alt`. Na Radovima još i `href` i `data-gallery` (popis slika, odvojen razmakom)

## SEO
**Što je napravljeno**
- Svaka usluga ima svoju stranicu (vlastiti URL, naslov, opis, H1, tekst, fotografije i česta pitanja), pa se svaka
  može rangirati za svoj upit, npr. „nadgrobni spomenici Osijek" ili „granitne radne ploče". `usluge.html` je pregled
  koji vodi na njih. Stari linkovi `usluge.html#stubista` i slični i dalje vode na karticu te usluge na pregledu
- Naslovi (`<title>`) i opisi (`meta description`) s ključnim pojmovima: kamenorezac, Čepin, Osijek,
  stubišta, kuhinjske radne ploče, spomenici. Dužina je prilagođena prikazu u Googleu (do ~60 i ~155 znakova)
- Jedan H1 po stranici s ključnim pojmom. Razine naslova idu redom, bez preskakanja
- `canonical` na svakoj stranici, pa se `kontakt.html?usluga=…` ne broji kao zasebna stranica
- Open Graph i Twitter oznake te slika za dijeljenje `img/og-kamen-dizajn.jpg` (1200 × 630)
- Strukturirani podaci (JSON-LD, schema.org) u `<head>` svake stranice:
  - lokalna tvrtka (`HomeAndConstructionBusiness`) s adresom, telefonom, radnim vremenom, područjem rada i Instagramom;
  - usluga (`Service`) na svakoj stranici usluge te popis usluga (`ItemList`) na pregledu;
  - putanja (`BreadcrumbList`);
  - česta pitanja (`FAQPage`) na Kontaktu i na stranicama usluga
- `sitemap.xml` sa svim stranicama i fotografijama (image sitemap) te `robots.txt` koji na njega upućuje
- `404.html` (ne indeksira se) i `.htaccess` za Apache hosting: stranica 404, sažimanje, predmemorija
  i zaštita `.md` datoteka. Preusmjeravanje na HTTPS i www je pripremljeno, ali isključeno
- Opisni `alt` tekstovi na svim fotografijama i ikona `img/apple-touch-icon.png`

**Prije objave (obavezno)**
- [ ] Domena: svugdje piše `https://www.kamendizajn.hr`. Zamijeniti pravom domenom pretraživanjem i zamjenom u
      `*.html`, `sitemap.xml` i `robots.txt`. Ako domena nema `www`, ukloniti ga i u `.htaccess` pravilu
- [ ] Telefon, e-mail, adresa, OIB i radno vrijeme nalaze se i u JSON-LD skripti u `<head>` svake stranice.
      Ako se neki podatak promijeni, pretražiti i zamijeniti ga u svim `*.html` datotekama
- [ ] Na `index.html` (O nama) navedena su mjesta Višnjevac, Josipovac, Tenja, Vladislavci i Ernestinovo.
      Potvrditi s firmom da ondje rade ili ih promijeniti
- [ ] Samo za Apache hosting: kad SSL radi, uključiti HTTPS/www pravila u `.htaccess` (maknuti `#`). Na Vercelu
      HTTPS radi sam, a preusmjeravanje na www se postavlja u Vercel → Settings → Domains
- [ ] Ne prenositi na poslužitelj `NAPOMENE.md` ni mapu `.claude` (na Vercelu to već sprječava `.vercelignore`)
- [ ] `sitemap.xml` → `<lastmod>`: kod veće izmjene sadržaja upisati novi datum

**Nakon objave (najveći učinak za lokalni SEO)**
- [ ] Google Business Profile (Google karte) za radionicu u Čepinu: isti naziv, adresa i telefon kao na stranici,
      kategorija „Kamenorezac" / „Klesar", fotografije radova, link na stranicu. Za lokalne upite to je važnije od svega ostalog
- [ ] Google Search Console: potvrditi domenu, poslati `sitemap.xml`, pratiti indeksiranje
- [ ] Provjeriti strukturirane podatke u alatu Rich Results Test (search.google.com/test/rich-results)
- [ ] Skupljati Google recenzije od zadovoljnih kupaca
- [ ] Upisati firmu u hrvatske imenike (npr. Moja tvrtka, Bizi, Fininfo) s istim nazivom, adresom i telefonom
- [ ] U bio na Instagramu staviti link na stranicu

## Tehnički
- **Obrazac za ponudu** šalje upit e-poštom preko Resenda, isto kao Stolarija Tukara. Funkcija `api/send.js` radi na
  **Vercelu** (na običnom Apache/PHP hostingu ne bi radila). Upit stiže na `kamenagatic@gmail.com`. Kad kupac upiše
  svoj e-mail, „Odgovori" ide izravno njemu. Fotografije se u pregledniku smanje na 1600 px prije slanja
  (najviše 8 datoteka, oko 3 MB ukupno) i stižu kao privitci. Zaštita od spama: skriveno polje i provjera da obrazac
  nije poslan brže od 4 sekunde.
- **Postavke na Vercelu** (projekt → Settings → Environment Variables):
  - [ ] `RESEND_API_KEY`: API ključ iz Resenda. Može biti isti kao kod Stolarije Tukara. Ključ se ne upisuje u
        datoteke stranice;
  - [ ] `MAIL_FROM` (neobavezno): pošiljatelj. Zadano je `Kamen Dizajn <upit@kamendizajn.hr>`, što radi tek kad
        je domena kamendizajn.hr potvrđena u Resendu (Resend → Domains → Add domain, zatim DNS zapisi kod
        registrara domene). Dok se to ne napravi, privremeno se može upisati adresa s već potvrđene domene,
        npr. `Kamen Dizajn <upit@stolarija-tukara.hr>`;
  - [ ] `MAIL_TO` (neobavezno): primatelj, zadano `kamenagatic@gmail.com`.
  - [ ] Nakon objave poslati jedan probni upit sa stranice i provjeriti da je stigao (i u mapu Spam).
- `kontakt.html?usluga=kuhinja` unaprijed odabire vrstu posla (koriste ga gumbi na stranicama usluga i Radovima).
- `radovi.html#kuhinja` otvara galeriju s uključenim filtrom (koriste ga stranice usluga, „Pogledajte sve radove").
- `.htaccess` poslužitelju javlja tip datoteke za WebP i postavlja predmemoriju za slike.
