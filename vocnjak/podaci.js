/* ================================================================
   Stručni sadržaj aplikacije Moj voćnjak. Datumi su okvirni, za ravničarske
   krajeve Srbije; aplikacija ih pomera kad korisnik potvrdi fazu ili nadmorsku visinu.
   "d" = [početak, kraj] kao MM-DD. "k" = karenca u danima samo gde je izvor navodi.
   ================================================================ */
const VOCE = {
  tresnja: { ime: 'Trešnja', gen: 'trešnje', aku: 'trešnju', boja: '#b3202c' },
  kruska: { ime: 'Kruška viljamovka', gen: 'kruške', aku: 'krušku', boja: '#7f8f14' },
  sljiva: { ime: 'Šljiva', gen: 'šljive', aku: 'šljivu', boja: '#5b3f8c' },
};

const FAZE = {
  tresnja: [
    { id: 'mir', ime: 'Mirovanje', slika: 't_mir', d: ['12-01', '02-28'], znak: 'Drvo je golo, pupoljci su čvrsti, smeđi i zatvoreni.', radi: 'Pokupi osušene (mumificirane) plodove i spali ih. Trešnju sada ne orezuj, sačekaj leto.' },
    { id: 'bub', ime: 'Bubrenje pupoljaka', slika: 't_bub', d: ['03-01', '03-24'], znak: 'Pupoljci se zaoble i nabreknu, ljuspe se razmiču, ali se listići još ne vide.', prsk: [
      { id: 't1', ime: 'Plavo prskanje', vaznost: 'obavezno', protiv: ['supljikavost', 'monilija', 'rakkos', 'stitasta'], sredstvo: 'Bakar + mineralno ulje', am: 'bakar-hidroksid ili bakar-oksihlorid; parafinsko (mineralno) ulje', kako: 'Okupaj celo drvo, i grane i deblo, dok ne počne da kaplje. Uradi ga pre nego što se vide zeleni vrhovi. Dan treba da bude suv, bez vetra i mraza.' }] },
    { id: 'bal', ime: 'Beli balon', slika: 't_bal', d: ['03-25', '04-04'], znak: 'Beli pupoljci su nabubreli kao baloni, prvi cvetovi samo što se nisu otvorili.', prsk: [
      { id: 't2', ime: 'Protiv sušenja cvetova', vaznost: 'obavezno', protiv: ['monilija'], sredstvo: 'Fungicid za moniliju', am: 'ciprodinil ili boskalid + piraklostrobin', kako: 'Prskaj na početku cvetanja (najkasnije kad je otvoreno 10–20% cvetova) i pre najavljene kiše. Samo fungicid, bez insekticida.' }] },
    { id: 'cve', ime: 'Cvetanje', slika: 't_cve', d: ['04-05', '04-17'], pcele: true, znak: 'Većina cvetova je otvorena, pčele lete.', prsk: [
      { id: 't3', ime: 'Ponovi protiv sušenja cvetova', vaznost: 'ako je kišno', protiv: ['monilija'], sredstvo: 'Fungicid za moniliju, druga grupa', am: 'boskalid + piraklostrobin ili ciprodinil (ne isto kao prošli put)', kako: 'U punom cvetu ako pada kiša ili su jutra maglovita. Prskaj uveče, kad pčele ne lete. Insekticid u cvetu je zabranjen.' }] },
    { id: 'pre', ime: 'Precvetavanje', slika: 't_pre', d: ['04-18', '05-04'], znak: 'Latice opadaju, izlaze mladi listovi, vide se zametnuti plodići.', prsk: [
      { id: 't4', ime: 'Zaštita mladog lista', vaznost: 'obavezno', protiv: ['pegavost', 'supljikavost'], sredstvo: 'Fungicid za pegavost lista', am: 'kaptan, dodin ili difenokonazol (ako su odobreni za trešnju)', kako: 'Prva zaraza listova nastaje baš sada. Dobro pokrij i donju stranu lista.' }] },
    { id: 'zel', ime: 'Zeleni plod', slika: 't_zel', d: ['05-05', '05-19'], znak: 'Plodovi su zeleni i tvrdi, veličine graška i veći.', prsk: [
      { id: 't5', ime: 'Ponovi zaštitu lista', vaznost: 'ako je kišno', protiv: ['pegavost', 'supljikavost'], sredstvo: 'Fungicid za pegavost lista', am: 'druga aktivna materija nego prošli put', kako: 'Ponovi 10–14 dana posle prethodnog prskanja ako je bilo kiše.' },
      { id: 't6', ime: 'Protiv crne vaši', vaznost: 'samo ako je vidiš', protiv: ['vas'], sredstvo: 'Insekticid za vaši', am: 'flonikamid ili acetamiprid', k: 14, kako: 'Pogledaj vrhove mladara: ako su listovi uvijeni i puni crnih vaši, prskaj. Ako je zahvaćeno samo nekoliko vrhova, dovoljno je da ih odsečeš.' }] },
    { id: 'boj', ime: 'Plod menja boju', slika: 't_boj', d: ['05-20', '06-04'], znak: 'Plod prelazi iz zelene u žutu, pa u crvenkastu boju.', prsk: [
      { id: 't7', ime: 'Protiv trešnjine muve', vaznost: 'obavezno', protiv: ['muva'], sredstvo: 'Insekticid za trešnjinu muvu', am: 'acetamiprid (karenca 14 dana) ili cijantraniliprol (7 dana)', k: 14, kako: 'Okači žute lepljive ploče početkom maja. Prskaj kad plod počne da žuti i kad se muve uhvate. Rane sorte obično sazru pre muve, pa im ovo najčešće ne treba.' },
      { id: 't8', ime: 'Protiv truleži ploda', vaznost: 'ako je kišno', protiv: ['trulez'], sredstvo: 'Fungicid sa kratkom karencom', am: 'boskalid + piraklostrobin ili fenheksamid', kako: 'Pre kiše, naročito ako plodovi pucaju. Karenca mora da bude kraća od broja dana do berbe.' }] },
    { id: 'ber', ime: 'Berba', slika: 't_ber', d: ['06-05', '06-30'], znak: 'Plod je dobio punu boju i slast karakterističnu za sortu.', radi: 'Ne prskaj. Beri sa peteljkom i pazi da ne otkineš majsku kiticu, na njoj je rod za narednu godinu. Oberi sve: preostali plodovi hrane trešnjinu muvu.' },
    { id: 'pos', ime: 'Posle berbe', slika: 't_pos', d: ['07-01', '10-19'], znak: 'Drvo je obrano, lišće je zeleno, stvaraju se cvetni pupoljci za sledeću godinu.', radi: 'Sada je pravo vreme da orežeš trešnju, najkasnije do kraja avgusta. Zalivaj u suši.', prsk: [
      { id: 't9', ime: 'Sačuvaj list do jeseni', vaznost: 'ako ima pega', protiv: ['pegavost'], sredstvo: 'Fungicid za pegavost lista', am: 'dodin, kaptan ili difenokonazol (ako su odobreni)', d: ['07-01', '07-20'], kako: 'Ako list opadne već u julu, drvo ulazi u zimu slabo i sledeće godine slabije rodi.' }] },
    { id: 'opa', ime: 'Opadanje lišća', slika: 't_opa', d: ['10-20', '11-30'], jesen: true, znak: 'Lišće žuti i pada.', prsk: [
      { id: 't10', ime: 'Jesenje plavo prskanje', vaznost: 'obavezno', protiv: ['rakkos', 'supljikavost', 'monilija'], sredstvo: 'Bakar', am: 'bakar-hidroksid, bakar-oksihlorid ili bakar-sulfat', kako: 'Bakterija ulazi kroz ožiljke otpalog lista. Prvo prskanje kad list počne da opada, drugo kad opadne skoro sav. Lišće pokupi i ukloni.' }] },
  ],
  kruska: [
    { id: 'mir', ime: 'Mirovanje', slika: 'k_mir', d: ['12-01', '02-14'], znak: 'Drvo je golo, pupoljci su zatvoreni.', radi: 'Pregledaj grane i odseci sve što je crno, suvo ili ima rane. Od februara možeš da orezuješ.' },
    { id: 'buv', ime: 'Kraj zime', slika: 'k_buv', d: ['02-15', '03-09'], znak: 'Pupoljci još miruju, ali je danju toplije od 10 °C. Kruškine buve izlaze i kreću da polažu jaja.', prsk: [
      { id: 'k1', ime: 'Prvo prskanje protiv buve', vaznost: 'obavezno', protiv: ['buva'], sredstvo: 'Mineralno ulje + piretroid', am: 'parafinsko ulje; cipermetrin ili deltametrin', kako: 'Izaberi sunčan dan bez vetra, preko 10 °C, i prskaj u najtoplijem delu dana. Ulje ometa polaganje jaja, a piretroid ubija odrasle buve. Ovo je najvažnije prskanje za krušku.' }] },
    { id: 'bub', ime: 'Bubrenje pupoljaka', slika: 'k_bub', d: ['03-10', '03-28'], znak: 'Pupoljci nabubre, ljuspe se razmiču i pojavljuju se prvi zeleni vrhovi.', prsk: [
      { id: 'k2', ime: 'Plavo prskanje', vaznost: 'obavezno', protiv: ['krastavost', 'plamenjaca', 'stitasta'], sredstvo: 'Bakar (+ mineralno ulje ako nisi već prskao uljem)', am: 'bakar-hidroksid ili bakar-oksihlorid', kako: 'Završi dok su zeleni vrhovi kraći od 1 cm. Kasnije bakar u punoj koncentraciji može da oprži list i plod.' }] },
    { id: 'bal', ime: 'Beli pupoljak', slika: 'k_bal', d: ['03-29', '04-07'], znak: 'Cvast se rastvorila, pupoljci se vide jedan po jedan i počinju da bele.', prsk: [
      { id: 'k3', ime: 'Protiv krastavosti', vaznost: 'obavezno', protiv: ['krastavost', 'rdja'], sredstvo: 'Fungicid za krastavost', am: 'kaptan, ditianon ili difenokonazol', kako: 'Najbolje dan pre kiše. Kaptan ne mešaj sa mineralnim uljem i ne koristi ga bar dve nedelje posle ulja, jer može da oprži list.' }] },
    { id: 'cve', ime: 'Cvetanje', slika: 'k_cve', d: ['04-08', '04-20'], pcele: true, znak: 'Cvetovi su otvoreni, vide se tamnocrveni prašnici.', prsk: [
      { id: 'k4', ime: 'Protiv bakterijske plamenjače', vaznost: 'ako je toplo i kišno', protiv: ['plamenjaca'], sredstvo: 'Bakar u jako smanjenoj koncentraciji', am: 'samo preparat na čijoj etiketi piše primena u cvetu', kako: 'Bakterija ulazi kroz cvet kad je toplo i vlažno. Prskaj uveče, pred kišu, 2–3 puta od početka cvetanja. Puna doza bakra u cvetu pravi štetu. Insekticid u cvetu je zabranjen.' }] },
    { id: 'pre', ime: 'Precvetavanje', slika: 'k_pre', d: ['04-21', '05-07'], znak: 'Otpalo je više od tri četvrtine latica, vide se mali plodići.', prsk: [
      { id: 'k5', ime: 'Krastavost i rđa', vaznost: 'obavezno', protiv: ['krastavost', 'rdja'], sredstvo: 'Fungicid za krastavost', am: 'difenokonazol, kaptan ili ditianon (promeni u odnosu na prošli put)', kako: 'Mladi list i plodić su sada najosetljiviji. Ponavljaj na 10–14 dana dok su proleća kišna.' },
      { id: 'k6', ime: 'Protiv larvi kruškine buve', vaznost: 'samo ako ih vidiš', protiv: ['buva'], sredstvo: 'Insekticid za buvu + okvašivač', am: 'abamektin ili spirotetramat (ako su odobreni)', kako: 'Pogledaj mladare: lepljiva medna rosa i sitne žućkaste larve u pazuhu lista. Prskaj dok su larve sitne, pre nego što ih medna rosa prekrije.' }] },
    { id: 'raz', ime: 'Mladi plod', slika: 'k_raz', d: ['05-08', '06-19'], znak: 'Plodići rastu do veličine oraha.', prsk: [
      { id: 'k7', ime: 'Protiv krastavosti, ponovo', vaznost: 'ako je kišno', protiv: ['krastavost', 'rdja'], sredstvo: 'Fungicid za krastavost', am: 'kaptan ili difenokonazol, naizmenično', d: ['05-08', '05-25'], kako: 'Ponovi 10–14 dana posle prethodnog. Kad je suvo, preskoči.' },
      { id: 'k8', ime: 'Protiv smotavca, prva generacija', vaznost: 'obavezno', protiv: ['smotavacj'], sredstvo: 'Insekticid za smotavca', am: 'hlorantraniliprol, acetamiprid ili virus granuloze (biološki)', d: ['05-18', '06-08'], kako: 'Okači feromonsku klopku krajem aprila. Prskaj 7–10 dana posle najvećeg ulova leptira, da pogodiš tek ispiljene gusenice.' }] },
    { id: 'kru', ime: 'Plod raste', slika: 'k_kru', d: ['06-20', '08-09'], znak: 'Plod dobija oblik kruške i krupnja.', radi: 'Proredi plodove: ostavi po jedan ili dva u svakom rodnom skupu. Tokom suše zalivaj.', prsk: [
      { id: 'k9', ime: 'Protiv smotavca, druga generacija', vaznost: 'obavezno', protiv: ['smotavacj', 'buva'], sredstvo: 'Insekticid sa kraćom karencom', am: 'hlorantraniliprol, spinetoram ili virus granuloze', d: ['07-10', '07-26'], kako: 'Vreme odredi po klopci. Obavezno proveri karencu, berba je u avgustu.' }] },
    { id: 'ber', ime: 'Berba viljamovke', slika: 'k_ber', d: ['08-10', '08-31'], znak: 'Plod je još zelen i tvrd, ali se lako odvaja kad ga podigneš u stranu.', radi: 'Viljamovka se bere dok je zelena i tvrda, pa dozreva u kući. Ako požuti na drvetu, u sredini postaje brašnasta. Ne prskaj.' },
    { id: 'pos', ime: 'Posle berbe', slika: 'k_pos', d: ['09-01', '10-24'], znak: 'Drvo je obrano, lišće je još zeleno.', radi: 'Skini trule plodove i proveri ima li sasušenih, pocrnelih vrhova (plamenjača). Takve grane odmah odseci i spali.' },
    { id: 'opa', ime: 'Opadanje lišća', slika: 'k_opa', d: ['10-25', '11-30'], jesen: true, znak: 'Lišće žuti ili crveni i pada.', prsk: [
      { id: 'k10', ime: 'Jesenje plavo prskanje', vaznost: 'obavezno', protiv: ['plamenjaca', 'krastavost'], sredstvo: 'Bakar', am: 'bakar-hidroksid, bakar-oksihlorid ili bakar-sulfat', kako: 'Kad opadne veći deo lista. Lišće pokupi i ukloni, u njemu prezimljava krastavost.' }] },
  ],
  sljiva: [
    { id: 'mir', ime: 'Mirovanje', slika: 's_mir', d: ['12-01', '02-28'], znak: 'Drvo je golo, pupoljci su sitni i zatvoreni.', radi: 'Skini sve sasušene plodove sa grana. Od druge polovine februara, kad prođu jaki mrazevi, možeš da orezuješ.' },
    { id: 'bub', ime: 'Bubrenje pupoljaka', slika: 's_bub', d: ['03-01', '03-22'], znak: 'Pupoljci su okruglasti i nabrekli, ljuspe se razmiču.', prsk: [
      { id: 's1', ime: 'Plavo prskanje', vaznost: 'obavezno', protiv: ['rogac', 'supljikavost', 'monilija', 'stitasta'], sredstvo: 'Bakar + mineralno ulje', am: 'bakar-hidroksid ili bakar-oksihlorid; parafinsko ulje', kako: 'Glavna odbrana od rogača. Mora se uraditi pre nego što se pupoljci otvore, posle je kasno. Dobro okupaj sve grančice.' }] },
    { id: 'bal', ime: 'Beli balon', slika: 's_bal', d: ['03-23', '04-02'], znak: 'Beli pupoljci su nabubreli, prvi cvetovi se otvaraju.', radi: 'Okači bele lepljive ploče za šljivinu osu.', prsk: [
      { id: 's2', ime: 'Protiv sušenja cvetova', vaznost: 'obavezno', protiv: ['monilija'], sredstvo: 'Fungicid za moniliju', am: 'ciprodinil ili boskalid + piraklostrobin', kako: 'Na početku cvetanja, pre kiše. Samo fungicid.' }] },
    { id: 'cve', ime: 'Cvetanje', slika: 's_cve', d: ['04-03', '04-13'], pcele: true, znak: 'Drvo je belo, pčele lete.', prsk: [
      { id: 's3', ime: 'Ponovi protiv sušenja cvetova', vaznost: 'ako je kišno', protiv: ['monilija'], sredstvo: 'Fungicid za moniliju, druga grupa', am: 'boskalid + piraklostrobin ili ciprodinil', kako: 'U punom cvetu ako je kišno i hladno. Prskaj uveče. Insekticid u cvetu je zabranjen.' }] },
    { id: 'pre', ime: 'Precvetavanje', slika: 's_pre', d: ['04-14', '04-26'], znak: 'Otpalo je više od 75% latica, vide se sitni zeleni plodići u ostacima cveta.', prsk: [
      { id: 's4', ime: 'Protiv šljivine ose', vaznost: 'obavezno', protiv: ['osa'], sredstvo: 'Insekticid', am: 'acetamiprid ili deltametrin', kako: 'Rok je kratak: tačno kad otpadne 75% latica i kad pčela više nema. Jedno prskanje na vreme je dovoljno. Ako je napad jak, ponovi posle 10–12 dana.' },
      { id: 's5', ime: 'Plamenjača i šupljikavost lista', vaznost: 'obavezno', protiv: ['polystigma', 'supljikavost'], sredstvo: 'Fungicid', am: 'kaptan ili difenokonazol (ako su odobreni za šljivu)', kako: 'Mladi list je sada najosetljiviji. Možeš zajedno sa insekticidom ako etikete dozvoljavaju mešanje.' }] },
    { id: 'for', ime: 'Zeleni plod', slika: 's_for', d: ['04-27', '06-04'], znak: 'Plodići su zeleni, rastu od graška do lešnika.', prsk: [
      { id: 's6', ime: 'Ponovi protiv plamenjače', vaznost: 'ako je kišno', protiv: ['polystigma', 'supljikavost'], sredstvo: 'Fungicid', am: 'difenokonazol ili kaptan (promeni u odnosu na prošli put)', d: ['04-28', '05-12'], kako: '10–14 dana posle prethodnog prskanja.' },
      { id: 's7', ime: 'Protiv smotavca, prva generacija', vaznost: 'ako ga klopka hvata', protiv: ['smotavacs', 'vas'], sredstvo: 'Insekticid', am: 'acetamiprid ili hlorantraniliprol', d: ['05-15', '06-01'], kako: 'Okači feromonsku klopku krajem aprila, na 1,5–2 m visine. Prskaj 7–10 dana posle najvećeg ulova.' }] },
    { id: 'raz', ime: 'Plod raste', slika: 's_raz', d: ['06-05', '07-31'], znak: 'Koštica je očvrsla, plod je zelen i krupnja.', prsk: [
      { id: 's8', ime: 'Protiv rđe', vaznost: 'ako je kišno', protiv: ['rdjas', 'polystigma'], sredstvo: 'Fungicid za rđu', am: 'difenokonazol', k: 28, d: ['06-10', '06-30'], kako: 'Rđa skida lišće pre vremena. Pregledaj donju stranu lista.' },
      { id: 's9', ime: 'Protiv smotavca, druga generacija', vaznost: 'obavezno', protiv: ['smotavacs'], sredstvo: 'Insekticid', am: 'hlorantraniliprol, acetamiprid ili spinetoram', d: ['07-05', '07-25'], kako: 'Ova generacija pravi najveću štetu: crvljivi plodovi pred berbu. Vreme odredi po klopci i pazi na karencu.' }] },
    { id: 'boj', ime: 'Plod menja boju', slika: 's_boj', d: ['08-01', '08-19'], znak: 'Plod plavi i dobija pepeljak.', prsk: [
      { id: 's10', ime: 'Protiv truleži ploda', vaznost: 'ako je kišno', protiv: ['trulez'], sredstvo: 'Fungicid sa kratkom karencom', am: 'boskalid + piraklostrobin ili fenheksamid', kako: 'Samo ako je kišno i ako do berbe ima više dana nego što traje karenca. Rane sorte (Čačanska rana, Čačanska lepotica) stižu ranije, pa računaj od svoje berbe.' }] },
    { id: 'ber', ime: 'Berba', slika: 's_ber', d: ['08-20', '09-20'], znak: 'Plod je plav, mekan i sladak. Čačanska lepotica stiže krajem jula ili početkom avgusta, Stenlej krajem avgusta i u septembru.', radi: 'Ne prskaj. Trule i crvljive plodove iznesi iz voćnjaka.' },
    { id: 'pos', ime: 'Posle berbe', slika: 's_pos', d: ['09-21', '10-24'], znak: 'Drvo je obrano, list je još zelen.', radi: 'Polomljene grane odseci ravno. Pođubri i zalij ako je suvo.' },
    { id: 'opa', ime: 'Opadanje lišća', slika: null, d: ['10-25', '11-30'], jesen: true, znak: 'Lišće žuti i pada.', prsk: [
      { id: 's11', ime: 'Jesenje plavo prskanje', vaznost: 'obavezno', protiv: ['rogac', 'supljikavost', 'monilija'], sredstvo: 'Bakar', am: 'bakar-hidroksid, bakar-oksihlorid ili bakar-sulfat', kako: 'Kad opadne veći deo lista, po suvom i mirnom danu. Lišće pokupi, u njemu prezimljavaju plamenjača i rđa.' }] },
  ],
};

/* Glavni termini orezivanja — ulaze u podsetnike isto kao prskanja. */
const REZIDBA_TERMIN = {
  tresnja: { id: 'rt', ime: 'Orezivanje trešnje', d: ['07-01', '08-25'] },
  kruska: { id: 'rk', ime: 'Orezivanje kruške', d: ['02-10', '03-20'] },
  sljiva: { id: 'rs', ime: 'Orezivanje šljive', d: ['02-15', '03-20'] },
};

/* crtez: ime funkcije za crtež grančice */
const REZIDBA = {
  tresnja: {
    kratko: 'Trešnja se orezuje leti, odmah posle berbe.',
    kada: ['Glavno orezivanje: jul i avgust, po suvom i toplom danu. Rane tada brzo zarastu.', 'Zimi i po kiši ne: kroz sveže rane ulaze bakterijski rak i gljive, a drvo curi smolu.', 'Izuzetak su mlada stabla do 3–4 godine. Njima se kruna oblikuje krajem marta, kad pupoljci krenu.'],
    grane: [
      { ime: 'Majska kitica', rodna: true, crtez: 'kitica', opis: 'Kratka, 1–3 cm, sa gusto zbijenim okruglim cvetnim pupoljcima i jednim uskim lisnim u sredini. Stoji na drvetu od dve i više godina.', rez: 'Čuvaj je. Nosi najveći deo roda i rađa više godina na istom mestu. Pazi da je ne odlomiš pri berbi.' },
      { ime: 'Mešovita rodna grančica', rodna: true, crtez: 'mesovita', opis: 'Prošlogodišnja grančica, 15–40 cm. Pri dnu ima nekoliko okruglih cvetnih pupoljaka, a dalje ka vrhu uske, lisne.', rez: 'Ostavi je. Naredne godine će se po njoj stvoriti majske kitice. Skrati samo predugačke, uvek iznad lisnog pupoljka.' },
      { ime: 'Jednogodišnji letorast', rodna: false, crtez: 'letorast', opis: 'Dug, prav i jak, sa uskim, zašiljenim pupoljcima celom dužinom. Ove godine neće roditi.', rez: 'Ako raste koso ka spolja, ostavi ga za novo rodno drvo. Ako ide ka sredini krune, iseci ga do osnove.' },
      { ime: 'Vodopija', rodna: false, crtez: 'vodopija', opis: 'Raste pravo uvis iz debele grane, bujna i debela. Nema cvetnih pupoljaka.', rez: 'Iseci je do osnove, najbolje leti dok je još zelena.' },
    ],
    koraci: ['Prvo iseci suve, bolesne i polomljene grane.', 'Zatim vodopije i sve što raste ka sredini krune.', 'Od dve grane koje se ukrštaju ili zaklanjaju, ostavi bolje postavljenu.', 'Spusti previsok vrh: skrati ga na bočnu granu koja raste ka spolja.', 'Grane povijene ka zemlji skrati na mladu granu koja ide naviše.', 'Ukupno ne skidaj više od četvrtine krune u jednoj godini.'],
    saveti: ['Trešnja najviše rodi na granama pod uglom od oko 45–60°. Mlade uspravne grane razvuci kanapom umesto da ih sečeš.', 'Većini sorti treba druga sorta za oprašivanje, koja cveta u isto vreme.', 'Rane šire od 2–3 cm premaži voćarskim voskom ili kalem-voskom.'],
  },
  kruska: {
    kratko: 'Viljamovka se orezuje krajem zime, pre kretanja vegetacije.',
    kada: ['Glavno orezivanje: od polovine februara do druge polovine marta, dok pupoljci ne krenu.', 'U junu ili julu ukloni vodopije dok su još zelene, kruna će imati više svetla.', 'Ako je bilo plamenjače, orezuj samo po suvom vremenu i dezinfikuj alat posle svakog reza.'],
    grane: [
      { ime: 'Rodni kolač', rodna: true, crtez: 'kolac', opis: 'Zadebljanje na mestu gde je prošle godine visio plod. Iz njega izbijaju nove kratke rodne grančice.', rez: 'Čuvaj ga. Kad se na starom drvetu nakupi mnogo kolača na gomili, proredi ih i ostavi 2–3 najjača.' },
      { ime: 'Kratka rodna grančica', rodna: true, crtez: 'stapka', opis: 'Do 10 cm, naborana, na vrhu ima jedan krupan, okrugao cvetni pupoljak. Iz njega izlazi cela cvast sa listovima.', rez: 'Ne skraćuj je. Pupoljak je na samom vrhu, pa bi rezom skinuo rod.' },
      { ime: 'Vita rodna grančica', rodna: true, crtez: 'vita', opis: 'Tanka i savitljiva, 15–30 cm, sa cvetnim pupoljkom na vrhu. Viljamovka u mladosti rađa najviše na njima.', rez: 'Ne skraćuj, samo proredi pregusto postavljene. Kad rodi, savije se pod plodom. Tada je skrati na mladu grančicu bliže osnovi.' },
      { ime: 'Letorast', rodna: false, crtez: 'letorast', opis: 'Prošlogodišnji prirast duži od 40 cm, sa uskim lisnim pupoljcima pripijenim uz koru.', rez: 'Uspravne iseci. Kose ostavi neskraćene ili ih povij, za godinu-dve će se obrasti rodnim grančicama.' },
      { ime: 'Vodopija', rodna: false, crtez: 'vodopija', opis: 'Debela, uspravna, izbija iz gornje strane grane ili oko starog velikog reza.', rez: 'Iseci je do osnove. Ne skraćuj je na pola, iz panja izbiju tri nove.' },
    ],
    koraci: ['Iseci suve grane i sve što je pocrnelo. Kod plamenjače seci bar 30 cm ispod zaraženog dela, a kod jakog napada i do 50 cm.', 'Skini vodopije i uspravne letoraste sa gornje strane grana.', 'Ostavi jednu vodilju na vrhu, konkurentske izdanke ispod nje iseci.', 'Proredi rodne grane da svaka dobije svetlo.', 'Stare iznurene rodne grane skrati na mladu grančicu. Godišnje obnovi oko petine rodnog drveta.', 'Skini izdanke iz korena i ispod mesta kalema.'],
    saveti: ['Viljamovka raste uspravno. Mlade grane povij na 50–60° i veži, pa će ranije proroditi.', 'Bolje je iseći nekoliko celih grana nego skraćivati sve redom. Skraćivanje tera bujnost, a proređivanje rod.', 'Potreban joj je oprašivač: Konferans, Boskova bočica ili Gijova u blizini.'],
  },
  sljiva: {
    kratko: 'Šljiva se orezuje krajem zime, kad prođu jaki mrazevi.',
    kada: ['Glavno orezivanje: od polovine februara do polovine marta, po suvom danu.', 'Odmah posle reza uradi plavo prskanje, bakar štiti sveže rane.', 'Bujna stabla dodatno proredi u julu ili avgustu, posle berbe ranih sorti.'],
    grane: [
      { ime: 'Majska kitica', rodna: true, crtez: 'kitica', opis: 'Kratka, do 5 cm, sa više okruglih cvetnih pupoljaka u gomilici. Nalazi se na dvogodišnjem i starijem drvetu.', rez: 'Čuvaj je. Na njima Stenlej i Čačanska lepotica nose veliki deo roda.' },
      { ime: 'Mešovita rodna grančica', rodna: true, crtez: 'mesovitas', opis: 'Prošlogodišnja, do oko 30 cm i duža. Ima i cvetne i lisne pupoljke, često po dva-tri zajedno: okrugli su cvetni, uski je lisni.', rez: 'Tanke i zasenjene skini, ostale proredi na oko 15 cm razmaka. Predugačke skrati.' },
      { ime: 'Letorast', rodna: false, crtez: 'letorast', opis: 'Jak prošlogodišnji prirast samo sa uskim lisnim pupoljcima.', rez: 'Deo ostavi, na njemu će se dogodine stvoriti majske kitice. Uspravne iseci.' },
      { ime: 'Izdanak i vodopija', rodna: false, crtez: 'vodopija', opis: 'Izdanci izbijaju iz korena oko stabla, a vodopije pravo uvis iz debelih grana.', rez: 'Izdanke otkopaj i iseci do korena. Vodopije iseci do osnove.' },
    ],
    koraci: ['Skini suve i polomljene grane i sve sasušene plodove.', 'Iseci izdanke oko stabla i vodopije.', 'Otvori sredinu krune, šljiva voli svetlo. Najčešći oblik je vaza sa 3–5 glavnih grana.', 'Skini grane koje se ukrštaju i one koje rastu ka unutra.', 'Rodno drvo starije od 4–5 godina zameni mladim: skrati granu na mladi letorast bliže osnovi.', 'Čačanska rodna traži oštriji rez jer inače prerodi, pa sledeće godine odmara.'],
    saveti: ['Ako se grane lome pod rodom, orezivanje je bilo preslabo. Bolje je rasteretiti zimi nego podupirati u avgustu.', 'Stenlej i Čačanska lepotica mogu da rode i bez oprašivača, ali rode bolje kad je druga sorta blizu.', 'Šljiva zahvaćena šarkom ne može da se izleči ni orezivanjem ni prskanjem. Koristi samo zdrave sadnice.'],
  },
};

const NE_RADI = [
  ['Ne ostavljaj čep', 'Panjić od nekoliko santimetara se osuši i istrune u granu. Seci tik uz prsten na osnovi grane.'],
  ['Ne seci u ravni sa deblom', 'Prsten pri osnovi grane zatvara ranu. Ako ga odsečeš, rana godinama ne zaraste.'],
  ['Ne skidaj previše odjednom', 'Ako skineš više od trećine krune, drvo odgovori šumom vodopija i preskoči rod.'],
  ['Ne orezuj po mrazu i kiši', 'Ispod oko −5 °C drvo puca, a po kiši se bolesti šire preko rana.'],
  ['Ne prenosi bolest makazama', 'Obriši sečivo alkoholom kad prelaziš sa stabla na stablo.'],
];

/* Bolesti i štetočine */
const STETE = {
  monilija: { ime: 'Sušenje cvetova i grančica', lat: 'Monilinia laxa', voce: ['tresnja', 'sljiva'], tip: 'bolest', slika: 'monilija', znak: 'Cvetovi naglo posmeđe i ostanu da vise. Vrhovi grančica se osuše, često sa kapljicom smole.', sta: 'Odseci osušene grančice 20–30 cm u zdravo i spali. Prskaj na početku cvetanja i u punom cvetu ako pada kiša.' },
  trulez: { ime: 'Mrka trulež ploda', lat: 'Monilinia fructigena, M. laxa', voce: ['tresnja', 'sljiva', 'kruska'], tip: 'bolest', slika: 'trulez', znak: 'Mrka mrlja se brzo širi po plodu, a na njoj se javljaju sivi ili žućkasti jastučići u krugovima. Plod se osuši i ostane na grani.', sta: 'Skidaj trule i sasušene plodove cele godine, oni su izvor zaraze. Prskaj pred zrenje samo ako je kišno.' },
  pegavost: { ime: 'Pegavost lista trešnje', lat: 'Blumeriella jaapii', voce: ['tresnja'], tip: 'bolest', slika: 'pegavost', znak: 'Sitne ljubičaste pege na licu lista. List požuti i opadne već početkom leta.', sta: 'Prskaj u precvetavanju i ponovi za 10–14 dana. U jesen pokupi lišće.' },
  supljikavost: { ime: 'Šupljikavost lista', lat: 'Stigmina carpophila', voce: ['tresnja', 'sljiva'], tip: 'bolest', slika: 'supljikavost', znak: 'Okrugle crvenosmeđe pege iz kojih ispadne sredina, pa list izgleda kao izrešetan.', sta: 'Bakar u jesen i u bubrenju, fungicid posle cvetanja.' },
  rakkos: { ime: 'Bakterijski rak i smolotočina', lat: 'Pseudomonas syringae', voce: ['tresnja', 'sljiva'], tip: 'bolest', slika: 'smola', znak: 'Udubljena tamna mesta na kori, iz njih curi ćilibarna smola. Grana iznad se suši.', sta: 'Leti iseci zahvaćene grane do zdravog drveta i spali. Bakar u opadanju lišća. Zimi ne orezuj trešnju.' },
  muva: { ime: 'Trešnjina muva', lat: 'Rhagoletis cerasi', voce: ['tresnja'], tip: 'štetočina', slika: 'muva', znak: 'Crvljive trešnje. Beli crv je u mesu ploda pored koštice, a plod je mek pri peteljci. Najviše strada kasno voće.', sta: 'Žute lepljive ploče od početka maja. Prskaj kad plod počne da žuti. Oberi sve plodove do kraja.' },
  vas: { ime: 'Lisne vaši', lat: 'Myzus cerasi i druge', voce: ['tresnja', 'sljiva'], tip: 'štetočina', slika: 'vas', znak: 'Vršni listovi su uvijeni i lepljivi, a sa donje strane su gusto zbijene crne ili zelene vaši. Mravi se penju uz stablo.', sta: 'Nekoliko zahvaćenih vrhova samo odseci. Prskaj ako je napad jak, ali ne u cvetu. Bubamare ih jedu.' },
  buva: { ime: 'Kruškina buva', lat: 'Cacopsylla pyri', voce: ['kruska'], tip: 'štetočina', slika: 'buva', znak: 'Listovi i plodovi su lepljivi od medne rose, pa pocrne od čađavica. Sitne žućkaste larve su u pazuhu lista.', sta: 'Najvažnije je ulje krajem zime, pre polaganja jaja. Ne preteruj sa azotom i skidaj vodopije, na njima se najviše množi.' },
  krastavost: { ime: 'Krastavost i čađava pegavost', lat: 'Venturia pyrina', voce: ['kruska'], tip: 'bolest', slika: 'krastavost', znak: 'Maslinastocrne baršunaste mrlje na listu i plodu. Plod ispuca i deformiše se.', sta: 'Prskaj od bubrenja do juna, uvek pre kiše. Proredi krunu da se list brzo suši i pokupi opalo lišće.' },
  plamenjaca: { ime: 'Bakterijska plamenjača', lat: 'Erwinia amylovora', voce: ['kruska'], tip: 'bolest', slika: 'plamenjaca', znak: 'Cvetovi, listovi i vrhovi pocrne kao oprljeni vatrom i ne opadaju. Vrh mladara se povije kao drška kišobrana.', sta: 'Odmah iseci bar 30 cm ispod zaraze (kod jakog napada i do 50 cm), po suvom vremenu, i spali. Alat dezinfikuj posle svakog reza. Zaraza može da osuši celo drvo za jednu sezonu.' },
  rdja: { ime: 'Rđa kruške', lat: 'Gymnosporangium sabinae', voce: ['kruska'], tip: 'bolest', slika: 'rdja', znak: 'Jarko narandžaste pege na licu lista, u jesen kvržice sa donje strane.', sta: 'Gljiva prezimljava na ukrasnim klekama u okolini. Ako možeš, ukloni kleku. Prskanja protiv krastavosti najčešće suzbiju i nju.' },
  smotavacj: { ime: 'Jabukin smotavac', lat: 'Cydia pomonella', voce: ['kruska'], tip: 'štetočina', slika: 'smotavacj', znak: 'Crvljiva kruška. Rupa na plodu sa izmetom, a ružičasta gusenica je kod semenki.', sta: 'Feromonska klopka od kraja aprila. Prskaj 7–10 dana posle najvećeg ulova. Crvljive plodove skupljaj i uništi.' },
  rogac: { ime: 'Rogač šljive', lat: 'Taphrina pruni', voce: ['sljiva'], tip: 'bolest', slika: 'rogac', znak: 'Plodovi su izduženi, spljošteni i savijeni kao rogač, svetlozeleni i bez koštice.', sta: 'Pomaže samo prskanje bakrom pre otvaranja pupoljaka. Kad se rogači pojave, kasno je. Poberi ih i spali pre nego što se pobele.' },
  polystigma: { ime: 'Plamenjača šljive', lat: 'Polystigma rubrum', voce: ['sljiva'], tip: 'bolest', slika: 'polystigma', znak: 'Zadebljale žute, pa narandžastocrvene pege na listu.', sta: 'Prskaj od precvetavanja do juna na 10–14 dana. Opalo lišće pokupi, u njemu prezimljava.' },
  rdjas: { ime: 'Rđa šljive', lat: 'Tranzschelia pruni-spinosae', voce: ['sljiva'], tip: 'bolest', slika: 'rdjas', znak: 'Žute tačkice na licu lista i smeđi prah sa donje strane. Lišće opada već u avgustu.', sta: 'Prskaj u junu ako je kišno.' },
  osa: { ime: 'Šljivina osa', lat: 'Hoplocampa minuta, H. flava', voce: ['sljiva'], tip: 'štetočina', slika: 'osa', znak: 'Zeleni plodići veličine graška imaju okruglu rupicu, mirišu na stenicu i masovno opadaju u maju.', sta: 'Bele lepljive ploče pre cvetanja. Prskaj kad otpadne 75% latica.' },
  smotavacs: { ime: 'Šljivin smotavac', lat: 'Grapholita funebrana', voce: ['sljiva'], tip: 'štetočina', slika: 'smotavacs', znak: 'Na plodu je kapljica smole, unutra crvenkasta gusenica i izmet. Plod plavi i opada pre vremena.', sta: 'Feromonska klopka od kraja aprila. Najvažnije je prskanje u julu protiv druge generacije.' },
  stitasta: { ime: 'Štitaste vaši i jaja grinja', lat: 'Diaspididae, Panonychus ulmi', voce: ['tresnja', 'kruska', 'sljiva'], tip: 'štetočina', slika: null, znak: 'Sitne sive ili smeđe krljušti na kori, ili crvena jajašca oko pupoljaka.', sta: 'Mineralno ulje pred kretanje vegetacije uguši ih pod štitom.' },
};

/* Poslovi po mesecima (indeks 0 = januar); v = voćke na koje se odnosi */
const POSLOVI = [
  [['Skini sasušene plodove sa grana'], ['Proveri zaštitu mladih stabala od zečeva i glodara'], ['Naoštri i dezinfikuj makaze i testeru']],
  [['Orezuj krušku i šljivu kad prođu jaki mrazevi', ['kruska', 'sljiva']], ['Prskaj krušku protiv buve kad bude preko 10 °C', ['kruska']], ['Nabavi bakar i mineralno ulje za mart']],
  [['Plavo prskanje pre otvaranja pupoljaka'], ['Prvo prolećno đubrenje azotom (KAN), pa zalivanje ili plitko okopavanje'], ['Završi orezivanje kruške i šljive', ['kruska', 'sljiva']], ['Posadi nove sadnice dok miruju']],
  [['Prati prognozu za mraz u cvetanju'], ['Ne koristi insekticide dok cveta'], ['Okači bele ploče za šljivinu osu', ['sljiva']], ['Krajem meseca okači feromonske klopke za smotavce', ['kruska', 'sljiva']]],
  [['Okači žute lepljive ploče za trešnjinu muvu', ['tresnja']], ['Pregledaj vrhove mladara na vaši i buvu'], ['Drugo đubrenje azotom, najkasnije do kraja maja'], ['Čisti travu oko stabala']],
  [['Beri trešnje i proveri karencu pre toga', ['tresnja']], ['Proredi plodove kruške na 1–2 po cvasti', ['kruska']], ['Skidaj zelene vodopije'], ['Zalivaj obilno na 7–10 dana ako nema kiše']],
  [['Orezuj trešnju posle berbe', ['tresnja']], ['Prati klopke, vreme je druge generacije smotavca', ['kruska', 'sljiva']], ['Podupri grane preopterećene rodom', ['kruska', 'sljiva']], ['Zalivaj uveče ili rano ujutru, u zemlju a ne po lišću']],
  [['Beri viljamovku dok je zelena i tvrda', ['kruska']], ['Završi orezivanje trešnje do kraja meseca', ['tresnja']], ['Beri rane šljive', ['sljiva']], ['Kupi i uništavaj opale crvljive plodove']],
  [['Beri Stenlej i kasne šljive', ['sljiva']], ['Pripremi rupe za jesenju sadnju'], ['Ne đubri više azotom, drvo mora da sazri za zimu']],
  [['Jesenje đubrenje: NPK sa malo azota i dosta kalijuma, ispod cele krošnje'], ['Svake treće ili četvrte godine zgoreo stajnjak, oko 4–5 kg po m²'], ['Naruči sadnice iz proverenog rasadnika']],
  [['Jesenje prskanje bakrom kad lišće opadne'], ['Pokupi i ukloni opalo lišće'], ['Sadi nove voćke, najbolje vreme je sada'], ['Obmotaj mlada stabla mrežom protiv zečeva']],
  [['Okreči debla po suvom danu, štiti od mrazopucina'], ['Pregledaj krune i zapiši šta ćeš da orezuješ'], ['Operi i osuši prskalicu, ispusti vodu da ne pukne']],
];

const PRAVILA = [
  ['Pre prskanja', 'Pročitaj celu etiketu. Tu su tačna doza, karenca, broj prskanja i da li je sredstvo odobreno za tvoju voćku. Ako se etiketa i aplikacija razlikuju, važi etiketa.'],
  ['Vreme', 'Suvo, bez vetra (do oko 10–15 km/h), između 8 i 25 °C, bez kiše bar 6 sati posle. Najbolje rano ujutru ili predveče.'],
  ['Pčele', 'Insekticid u cvetu je zabranjen. Pre prskanja pokosi cvetnu travu ispod voćki i javi pčelarima u okolini.'],
  ['Zaštita', 'Rukavice, maska sa filterom, naočare, dugi rukavi i čizme. Ne jedi i ne puši. Posle se istuširaj i odvojeno operi odeću.'],
  ['Mešanje', 'Napuni pola rezervoara vodom, dodaj sredstvo pa dopuni. Bakar i kaptan ne mešaj sa bilo čim, uvek proveri etiketu.'],
  ['Menjaj sredstva', 'Nemoj istu aktivnu materiju više puta zaredom. Gljive i insekti se naviknu.'],
  ['Zabranjeno u Srbiji', 'Hlorpirifos, dimetoat, mankozeb i tiofanat-metil više nisu dozvoljeni, iako ih stari saveti pominju. Stare zalihe ne koristi.'],
  ['Ostaci', 'Pripremi samo onoliko koliko ti treba. Ostatak nikad ne sipaj u kanal, bunar ili potok. Praznu ambalažu isperi tri puta i predaj sakupljaču.'],
  ['Trovanje', 'Pozovi 194 ili Centar za kontrolu trovanja VMA i pokaži etiketu sredstva.'],
];
