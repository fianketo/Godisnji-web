# OdmorPro – Evidencija odsustva i rasporeda

Aplikacija je jedan samostalan HTML fajl (`index.html`) — bez servera, bez build koraka. Radi na dva načina:

- **Bez podešavanja Firebase-a**: sve radi lokalno u browseru (`localStorage`), kao demo/test režim. Podaci nisu deljeni između uređaja i mogu se izgubiti (svaki uređaj ima svoju kopiju).
- **Sa podešenim Firebase-om (preporučeno za pravu upotrebu)**: svi zaposleni u firmi dele iste, trajne podatke u oblaku, uživo (real-time) — kad neko prijavi odsustvo ili ga admin odobri, svi ostali to odmah vide, na bilo kom uređaju. Registracija i prijava su prave (Firebase Authentication), lozinke se ne čuvaju u samoj aplikaciji.

## Šta aplikacija radi

- **Nalozi** – samostalna registracija je namenjena samo za **jednokratni admin bootstrap** (prva osoba koja se ikad registruje automatski postaje Admin) i skrivena je sa login ekrana (otvara se preko `index.html?register`, pogledaj korak 8 ispod). Ubuduće, admin dodaje sve zaposlene kroz *Dodaj radnika* (puni profil + lozinka koju admin zada). Email pri dodavanju radnika je opcion — ako ga radnik nema, aplikacija napravi korisničko ime od imena (npr. `marko.nikolic`) koje se koristi umesto email-a i za prijavu i za sve ostalo.
- **Više administratora** – u *Podešavanja → Korisnici sistema* admin može bilo kom korisniku da klikne **👑 Postavi za admina**; ta osoba odmah dobija isti meni, izgled i sva prava kao admin (odobravanje zahteva, radnici, izveštaji, podešavanja), a ako ima svoj profil radnika, zadržava i *Moj kalendar / Podnesi zahtev / Moj profil*. Prava se uklanjaju dugmetom **Ukloni admina**. Sopstvenu ulogu ne možeš da menjaš, pa aplikacija nikad ne može slučajno ostati bez admina.
- **Korisnički profil** – svaki zaposleni ima *Moj profil* sa ličnim podacima i istorijom odsustava, i *Moj zahtev* gde sam prijavljuje odsustvo (tip, datumi, automatski obračun radnih dana, razlog) — ide Adminu na odobrenje.
- **Zajednički kalendar** – na *Kontrolnoj tabli* svi vide ko je odsutan (mesečni/nedeljni/dnevni prikaz), boje po tipu odsustva, status (odobreno/na čekanju).
- **Statistika** – kartice (broj zaposlenih, ko je danas odsutan, zahtevi na čekanju, prosek preostalih dana) + Admin stranica *Izveštaji* sa grafikonom i izvozom u CSV/PDF.
- **Upravljanje zahtevima** (Admin) – odobravanje/odbijanje, uz kalendar ispod liste zahteva koji odmah pokazuje ko je sve trenutno odsutan, i upozorenje ispod imena radnika ako se njegov zahtev preklapa sa već odobrenim odsustvom nekog drugog radnika.
- **Admin upisuje odsustvo umesto radnika** – ako radnik nije podneo zahtev a bio je odsutan, admin klikne **➕ Unesi odsustvo za radnika** (na stranici *Zahtevi*) ili **➕ Unesi odsustvo** (na *Detalji radnika*), izabere radnika, tip, datume i napomenu. Odsustvo se odmah upisuje kao odobreno, dani se obračunavaju isto kao kod odobrenog zahteva (prošli datumi se odmah oduzimaju), radnik dobija obaveštenje, a u istoriji piše „upisao admin”. Bolovanje može da se upiše i bez datuma završetka (u toku).
- **Podsetnik pred odmor** – radnik dobija obaveštenje (in-app + email, ako je podešen) 7 dana pre nego što mu počne odobreni godišnji/slobodan dan/plaćeno odsustvo.
- **Odloženo oduzimanje dana** – kad se zahtev odobri, dani se ne oduzimaju od "Preostalo" odmah, nego tek kad taj datum stvarno prođe. Do tada se odobreno-ali-još-neiskorišćeno odsustvo vidi kao napomena "Sa rezervacijama: N" ispod "Preostalo" (na *Moj profil*, *Detalji radnika*, i kao kolona u *Zahtevi*), a glavni broj "Preostalo" uvek pokazuje realno stanje na dan danas.
- **Vikendi se ne računaju u godišnji odmor** – kad se bira period za "Godišnji odmor" (na kalendaru ili u formi), subota i nedelja se automatski izuzimaju iz broja dana (npr. 2 nedelje Mon-Pet = 10 dana, ne 14). Za "Slobodan dan" se izuzima samo nedelja — subota se računa, jer neki radnici rade subotom. Bolovanje i plaćeno odsustvo i dalje broje sve kalendarske dane.
- **Godišnji obračun** – 1. januara svako dobija novih 20 dana godišnjeg odmora **plus** ono što mu je ostalo od prethodne godine (ne propada). Slobodni dani se **ne prenose** — svake godine se vraćaju na podrazumevanih 3 (admin može da promeni broj po zaposlenom u *Dodaj radnika*). Ovo se automatski primeni čim neko prvi put otvori aplikaciju posle Nove godine — nema potrebe za ručnim resetom.
- **Feed** – objave za ceo tim: svaki zaposleni može da napiše objavu i doda sliku (automatski se smanjuje), uz „Sviđa mi se” i komentare. Autor briše svoje objave/komentare, admin bilo koje. Dugme Feed pokazuje broj novih objava. Admin i autor objave vide **👁 Videlo N/M** — ko je video objavu (i kada), a ko nije.
- **Nova godina** – 1. januara neiskorišćeni godišnji odmor se prenosi i dodaje se 20 novih dana; slobodni dani se ne prenose (ponovo kreću od punog broja). Stanje na kraju godine se čuva u `year_summaries` svakog radnika, istorija se prikazuje po godinama (dugmad 2027 / 2026 🔒), a zapisi zatvorene godine su samo za čitanje. Odsustvo koje je počelo u decembru računa se staroj godini.
- **Mejlovi preko Gmail-a** – besplatno oko 100 mejlova dnevno sa vašeg Gmail naloga preko Google Apps Script-a (kod je u `google-apps-script/Code.gs`). Podešava se u Podešavanja → 📮 Mejlovi preko Gmail-a: kopirate kod, nalepite ga na script.google.com, pokrenete `probniMejl`, objavite kao Web app (Execute as: Me, Who has access: Anyone) i nalepite URL u aplikaciju (čuva se u `app_settings/mailScriptUrl`). Skripta šalje samo kad zahtev dolazi od prijavljenog korisnika aplikacije. Ako Gmail nije podešen ili je dnevni limit potrošen, mejl ide preko EmailJS-a.
- **Istorija mejlova** – svaki poslat mejl se beleži (kome, kada, naslov, poslat ili ne, ko ga je poslao) u `email_log`. Admin je vidi u Podešavanjima → ✉️ Probni mejl → *📬 Istorija mejlova*. Da li je mejl otvoren ne može da se prati (EmailJS to ne podržava).
- **Raspored po laboratorijama** – traka sa danima u nedelji; za izabrani dan svaka laboratorija prikazuje 1. i 2. smenu. Admin pravi laboratorije (*Dodaj / izmeni laboratorije* — naziv, vreme smena, boja), stavlja radnike u smene (*+ Dodaj*) i može da kopira raspored sa prethodnog dana ili iz prošle nedelje. Ako je radnik tog dana već raspoređen negde drugde, biće **premešten** i dobija obaveštenje (zvonce + email, ako je podešen). Radnik na odobrenom odsustvu je precrtan sa 🌴. Radnici vide raspored i mogu da uključe *Moj raspored*. Smena bez ljudi ili gde su svi na odsustvu označena je crveno. Admin može da **obavesti radnike** o rasporedu za nedelju (svako dobija svoje smene, u aplikaciji i po želji mejlom), da **štampa nedelju** i otvori **mesečni pregled smena** po radniku i laboratoriji, sa izvozom u Excel (CSV). Na Dashboard-u svaki radnik vidi karticu **Moje smene** za narednih 7 dana. Na Feed-u admin može da **zakači** objavu na vrh i označi je kao **važnu** (obaveštenje svima). Podaci se čuvaju u bazi pod `feed`, `labs`, `lab_schedule` i `lab_schedule_meta`.
- **Trebovanje** – potrošni materijal po laboratorijama. Radnik izabere laboratoriju i dodirom na pločice artikala sastavi trebovanje (kategorije, „⭐ Često”, pretraga, „🔁 Ponovi poslednje”); artikal kojeg nema na listi doda sam i on ostaje u katalogu za sve. Admin odobrava (može da promeni količine) ili odbija uz razlog. Ljudi koje admin izabere u *Trebovanja → ✉️ Ko prima trebovanja* dobijaju mejl za svako novo trebovanje, vide sva trebovanja i pakuju ih uz **ček-listu** (spakovani artikli postaju svetlo plavi, upisuje se spakovana količina), pa označe *Isporučeno*. Kartica *Pakovanje* sabira šta treba spakovati po laboratoriji; ima štampu i izvoz u Excel. Admin u *Katalogu* sređuje artikle (naziv, jedinica, kategorija, sakrivanje, brisanje). Podaci su u bazi pod `treb_items`, `treb_orders` i `treb_settings`.
- Tamna/svetla tema (lokalno po uređaju), izvoz/uvoz svih podataka (JSON).
- **Video pozadina na login ekranu** – `login-bg.mp4` (+ `login-bg-poster.jpg` kao statična slika dok se video učita / za korisnike sa uključenim "smanji animacije"). Da zameniš video, samo prekopiraj svoj fajl preko `login-bg.mp4` — drži ga ispod ~5MB (720p, bez zvuka) da se brzo učita na mobilnom.
- **Instaliranje na telefon (PWA)** – "Add to Home Screen" radi kao prava aplikacija (svoja ikonica, bez browser trake). Zahteva `sw.js` (service worker) da bude registrovan i dostupan na sajtu — ako menjaš ime/putanju fajlova, ažuriraj i `manifest.json` i `sw.js`.

## Podešavanje Firebase-a (jednom, ~5-10 min, besplatno, bez kartice)

1. Idi na **https://console.firebase.google.com**, prijavi se Google nalogom, **Add project**.
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable.** Ovo omogućava pravu registraciju/prijavu.
3. **Build → Realtime Database → Create Database.** Izaberi region (npr. najbliži Evropi), izaberi **"Start in locked mode"**.
4. Otvori tab **Rules** te baze i zameni sadržaj sa:
   ```json
   {
     "rules": {
       ".read": "auth != null",
       ".write": "auth != null"
     }
   }
   ```
   Klikni **Publish**. Ovo znači: samo prijavljeni (registrovani) korisnici mogu da čitaju/pišu podatke — nasumični posetioci sajta ne mogu, čak i ako znaju adresu.
5. Zupčanik gore levo → **Project settings** → skroluj do "Your apps" → ikonica **Web (`</>`)** → daj ime (npr. "OdmorPro") → **Register app**. Prikazaće se `firebaseConfig` objekat.
6. Otvori `index.html`, pronađi na vrhu skripte `const FIREBASE_CONFIG = { ... }` (odmah ispod komentara „FIREBASE CONFIG"), i zameni placeholder vrednosti (`"YOUR_API_KEY"` itd.) pravim vrednostima iz koraka 5. Sačuvaj.
7. **Authentication → Settings → Authorized domains** → dodaj domen na kom će sajt živeti (npr. `tvoje-korisnicko-ime.github.io`). **Bez ovog koraka registracija/prijava neće raditi na živom sajtu** (radiće samo na `localhost` dok testiraš lokalno).
8. Otvori `index.html?register` (napomena: `?register` na kraju — registracija je namerno skrivena sa običnog login ekrana) i registruj se svojim pravim email-om. Taj nalog (prvi ikad registrovan) automatski postaje Admin. Ubuduće koristi običan `index.html` i dodaj ostale zaposlene kroz *Dodaj radnika* — link za registraciju ostaje skriven za njih.

### Bezbednosna pravila baze (preporučeno)

Osnovna pravila iz koraka 4 (`auth != null`) znače da bilo koji prijavljeni korisnik može da čita i menja sve podatke. Aplikacija sada ima i stroža pravila po ulozi (`database.rules.json`):

- radnik menja samo **svoj** profil i zahteve, svoje objave i komentare na Feed-u i svoje lajkove i oznaku da je video objavu;
- samo admin menja korisnike, uloge, druge radnike, laboratorije i raspored;
- čitljive lozinke koje admin vidi u *Podešavanjima* su u posebnom delu baze (`user_passwords`) koji **samo admini** mogu da čitaju — više nisu u `users`, koje čitaju svi.

Pravila se oslanjaju na mali indeks `roles/{uid}` koji aplikacija sama održava kad se admin prijavi. Redosled:

1. Posle objave nove verzije aplikacije, **prijavi se kao admin** (aplikacija tada napravi indeks i premesti lozinke).
2. Otvori *Podešavanja → 🔒 Zaštita baze*: treba da piše „✅ Spremno”.
3. Klikni **Kopiraj pravila**, pa u Firebase konzoli → **Realtime Database → Rules** obriši sve, nalepi i klikni **Publish**.

Stvarnu prijavu i dalje proverava Firebase Authentication (hashovano). Čitljiva kopija lozinke postoji samo radi lakšeg administriranja, po izričitom zahtevu — vidljiva je samo adminima.

Ako ne podesiš Firebase (ostaviš placeholder vrednosti u `FIREBASE_CONFIG`), aplikacija i dalje radi normalno u lokalnom demo režimu (admin/admin123, podaci samo na tom uređaju).

## Podešavanje email obaveštenja (EmailJS, opciono, ~5 min, besplatno)

Bez ovog koraka, obaveštenja o odobrenju/odbijanju/izmeni zahteva stižu samo unutar aplikacije (zvonce 🔔). Sa ovim korakom, radnik dobija i pravi email — ali samo ako ima **pravi email** upisan (radnici kojima je generisano korisničko ime bez email-a ne mogu da prime mail, logično).

1. Idi na **https://www.emailjs.com**, napravi besplatan nalog (besplatan paket: ~200 email-ova mesečno).
2. **Email Services → Add New Service** → poveži svoj Gmail/Outlook (ili drugi provajder) → zapamti prikazani **Service ID**.
3. **Email Templates → Create New Template.** U telu šablona koristi promenljive `{{to_name}}`, `{{subject}}`, `{{message}}` (npr. naslov `{{subject}}`, telo "Zdravo {{to_name}}, {{message}}"). **Bitno:** u polju **"To Email"** (podešavanje primaoca, obično na vrhu editora) upiši `{{to_email}}` — bez ovoga mail ide na tvoju test adresu umesto radniku. Zapamti **Template ID**.
4. **Account → General** → zapamti **Public Key**.
5. Otvori `index.html`, pronađi `const EMAILJS_CONFIG = { ... }` (odmah ispod Firebase podešavanja), i zameni sve tri placeholder vrednosti (`YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`) pravim vrednostima iz koraka 2-4. Sačuvaj.

## Potpuno brisanje naloga radnika (Cloud Function, opciono, ~10 min)

Kad obrišeš radnika (iz *Radnici* ili *Podešavanja*), aplikacija odmah briše njegov profil i podatke — ali njegov **nalog za prijavu** (Firebase Authentication) ne može da se obriše iz samog browsera, to zahteva server-side pristup. Bez ovog koraka, ako kasnije pokušaš da napraviš novog radnika sa **istim** email-om ili automatskim korisničkim imenom, Firebase će ga odbiti jer "već postoji" (iako je radnik odavno obrisan iz aplikacije).

Ovaj korak to rešava — postavlja malu Cloud Function (`functions/index.js`) koja stvarno briše nalog za prijavu kad obrišeš radnika:

1. **Nadogradi Firebase projekat na Blaze plan** (Firebase Console → dugme "Upgrade" dole levo). Blaze je plati-po-potrošnji, ali za ovoliko malu upotrebu (par brisanja mesečno) trošak ostaje 0.
2. Instaliraj Firebase CLI (jednom, na svom računaru): `npm install -g firebase-tools`
3. Uloguj se: `firebase login`
4. Iz root foldera projekta (gde je `firebase.json`) pokreni: `firebase deploy --only functions`
5. Gotovo — `.firebaserc` već pokazuje na projekat `odmorpro`. Ako ti se projekat drugačije zove, izmeni `"default"` vrednost u `.firebaserc` pre deploy-a.

Bez ovog koraka, brisanje radnika i dalje radi normalno (profil i podaci se uklanjaju) — samo se sam nalog za prijavu ne oslobađa za ponovnu upotrebu.

## Nabavka (posebna aplikacija, `nabavka/`)

Trebovanje potrošnog materijala od dobavljača — naslednik stare React
aplikacije. Adresa: `https://fianketo.github.io/Godisnji-web/nabavka/`.
**Radi samo lokalno:** nema prijave ni baze, sve se čuva u browseru na tom
računaru. Rezervnu kopiju (⚙️ → ⬇️ Preuzmi kopiju) pravite povremeno —
aplikacija podseti posle 14 dana; sa kopijom (⬆️ Vrati iz kopije) se sve
vraća i na drugom računaru.

- **Katalog:** dobavljač (ADOC, VICOR…) → aparat (INTEGRA 400+, E601…) →
  artikal (naziv, šifra, podrazumevana količina, jedinica). „✏️ Uredi
  katalog” uključuje menjanje/brisanje; „📋 Više odjednom” dodaje mnogo
  artikala (`naziv; šifra; količina; jedinica`, svaki u svom redu).
- **Pregled:** aparati su podtabovi (jedan po jedan ili „☰ Svi aparati”),
  artikli su pločice po abecedi, podeljene u grupe Reagensi / Kalibratori /
  Kontrole / Potrošni materijal. Grupa se pogađa iz naziva; u artiklu se može
  ručno izabrati („Grupa”).
- **Uređivanje na licu mesta** („✏️ Uredi katalog”): naziv artikla i aparata
  se ispravlja direktno u polju, grupa iz menija na pločici, 🗑 briše (uz
  „↩ Poništi”), „＋ novi artikal” na kraju svake grupe dodaje jednim Enterom.
  Pločica se prevlači (⠿) u drugu grupu ili na tab drugog aparata; štiklirani
  artikli se premeštaju ili brišu odjednom iz trake na dnu.
- **Pretraga** kroz sve dobavljače po nazivu ili šifri.
- **Lista trebovanja** grupisana po dobavljaču i aparatu. „✉️ Pošalji” pored
  dobavljača otvara Gmail u browseru sa popunjenim mejlom (nalog se može
  izabrati u ⚙️ Podešavanjima), program za mejl (Outlook…) ili kopira tekst.
- **Istorija:** svaka poslata narudžbina, status „čeka isporuku / stiglo”,
  „🔁 Ponovi” vraća iste stavke u listu.
- **Broj narudžbine** (npr. `TR-2026-014`, oznaka se menja u Podešavanjima;
  brojevi kreću od 1 svake godine) — u naslovu mejla (`{broj}`), u istoriji i
  na narudžbenici.
- **Narudžbenica (PDF):** A4 dokument sa podacima naručioca i dobavljača,
  tabelom i mestom za potpis/M.P. — iz prozora za slanje ili iz istorije;
  u prozoru za štampu se bira „Sačuvaj kao PDF”.
- **Izveštaj:** narudžbine po mesecima, po dobavljaču i najčešće naručivani
  artikli; „Izvoz u Excel (CSV)” daje sve stavke iz izabranog perioda.
- **Potrošnja:** uvoz PDF-a „Bilans po analizama” iz laboratorijskog programa;
  analize se automatski povezuju sa reagensima (ručne izmene se pamte), broj
  analiza se preračuna na izabrani broj dana + rezerva − stanje sa popisa i
  predloži broj pakovanja za Listu trebovanja. Više PDF-ova za isti period se
  sabira (npr. dva programa). PDF se čita u pregledaču (pdf.js).
- **Telefon + računar:** prijava OdmorPro administratorskim nalogom (⚙ Podešavanja →
  Telefon i računar) — podaci se čuvaju u istoj Firebase bazi pod `/nabavka`
  (pravilo u `database.rules.json`: samo admin) i usklađuju uživo. Popis se može
  raditi na telefonu (po aparatima), upisani brojevi se odmah vide na računaru.
  Bez prijave aplikacija radi lokalno kao ranije.
- **Kontakti** svih dobavljača na jednom ekranu, **boja po dobavljaču**,
  prikaz artikala kao **Pločice ili Lista** i **traženje duplikata**
  (skoro isti nazivi u istom aparatu) sa spajanjem.
- **📋 Popis:** artikal ima *minimum na stanju*; u popisu se upiše koliko je
  ostalo, a aplikacija u listu stavi *minimum − stanje − ono što je na putu*.
- **🖨️ Lista za popis:** štampana lista po dobavljaču (ili za sve) sa praznim
  kolonama *Na aparatu (testova)* i *Magacin (pakovanja)*, uz minimum i prošli
  popis. Artikal može imati *testova u pakovanju*; u popisu se testovi sa
  aparata preračunaju u pakovanja (npr. 40 testova + 1 kutija = 1,4).
- **📦 Prijem robe:** u istoriji se čekira šta je stiglo; ono što fali ostaje
  „na putu” (🚚, „🟡 Fali”), a „↪ Ostatak u listu” ga ponovo naručuje.
- **⏰ Podsetnik:** za artikle naručene bar dvaput aplikacija računa prosečan
  razmak i, kad prođe, nudi ih gore („Verovatno uskoro treba”).
- ⚙️ uvod i potpis mejla.

## Postavljanje na besplatan GitHub Pages

1. Napravi nalog na [github.com](https://github.com) ako ga nemaš.
2. **New repository** → ime npr. `odmorpro` → **Public** → kreiraj.
3. Otpremi (**Add file → Upload files**) fajl i preimenuj ga tačno u **`index.html`** (GitHub Pages traži baš to ime za početnu stranicu).
4. **Settings → Pages** → "Build and deployment" → **Deploy from a branch** → grana `main`, folder `/ (root)` → Save.
5. Posle 1-2 minuta sajt je dostupan na `https://tvoje-korisnicko-ime.github.io/odmorpro/`.
6. Ne zaboravi korak 7 iz sekcije o Firebase-u iznad (dodaj taj domen u Authorized domains) — inače će registracija/prijava raditi lokalno ali ne i na živom sajtu.

## Prijava

- **Bez Firebase-a (demo režim)**: `admin` / `admin123`.
- **Sa Firebase-om**: nema unapred zadatog naloga. Prva registracija (preko `index.html?register`) postaje Admin; sve ostale naloge admin dodaje kroz *Dodaj radnika*.

## Kontrola temperature (posebna aplikacija, `temperatura/`)

Upis očitanih temperatura po obrascima F-52 (frižideri), F-53 (temperatura i
vlažnost prostorije) i F-54 (terenske torbe). Adresa:
`https://fianketo.github.io/Godisnji-web/temperatura/` — može da se instalira
kao aplikacija na računaru. Podsetnik (zvuk + obaveštenje) u vreme merenja,
upozorenje van opsega sa upisom preduzete mere, naknadni upisi i ispravke se
beleže, mesečna štampa u izgledu obrazaca. Podaci se sami čuvaju u folderu koji se
izabere na računaru (`temperature-podaci.json` + dnevne kopije u `kopije/`,
Chrome/Edge); isti folder na mrežnom disku spaja upise sa više računara.

## Moj voćnjak (posebna aplikacija, `vocnjak/`)

Orezivanje i prskanje za trešnju, krušku viljamovku i šljivu. Adresa kad se spoji u `main`:
`https://fianketo.github.io/Godisnji-web/vocnjak/`, instalira se kao posebna aplikacija.

- **Danas**: šta je sada na redu, u kojoj su fazi voćke, prognoza za prskanje (Open-Meteo, samo ako se izabere mesto), poslovi za mesec i zabrana berbe dok traje karenca.
- **Prskanje**: sve faze sa fotografijama, okvirnim datumima, sredstvom, aktivnom materijom i uputstvom. „Potvrdi fazu” pomera sve naredne datume; pomera ih i nadmorska visina.
- **Orezivanje**: kada, koja je grana rodna (crteži i fotografije pupoljaka), šta se seče, gde se seče, greške.
- **Bolesti**: slike, prepoznavanje, šta raditi, kada se prska.
- **Dnevnik**: upis prskanja, karenca, kalkulator količine sredstva.
- **Podsetnici**: 3 dana ranije, na dan i pred istek roka (obaveštenje pregledača), kao i izvoz svih termina u kalendar telefona (`.ics`), koji zvoni i kad je aplikacija zatvorena.

Stručni sadržaj je u `vocnjak/podaci.js`, program u `vocnjak/app.js`. Kad se promeni bilo koja fotografija, povećati broj u `CACHE_NAME` u `vocnjak/sw.js`.
Fotografije su sa Wikimedia Commons; autori i licence su u `vocnjak/slike/slike.js` i u aplikaciji (Podešavanja → Autori fotografija).
