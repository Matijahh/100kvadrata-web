import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";

const OFFICE = "office@100-kvadrata.rs";

// When the current privacy policy and terms take effect. Users must be told
// about a change (in-app broadcast + email) at least 14 days before this date.
const EFFECTIVE = { sr: "1. januara 2027.", en: "1 January 2027" };

export type LegalDoc = {
  title: string;
  description: string;
  h1: string;
  body: ReactNode;
};

/* --------------------------------------------------------- privacy --- */

const privacySr: LegalDoc = {
  title: "Politika privatnosti — 100m²",
  description: "Kako 100m² prikuplja i koristi tvoje podatke.",
  h1: "Politika privatnosti",
  body: (
    <>
      <p className="legal__meta">Važi od {EFFECTIVE.sr}</p>

      <p>
        Ova politika objašnjava koje podatke aplikacija 100m² prikuplja, zašto
        ih prikuplja i šta ti možeš da uradiš s njima. Pisana je da bude
        razumljiva. Ako ti nešto nije jasno, piši nam na{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <h2>Koje podatke prikupljamo</h2>

      <p>
        <strong>Podaci naloga.</strong> Kada napraviš nalog, čuvamo tvoju imejl
        adresu, korisničko ime i lozinku u kriptovanom obliku. Ako se prijaviš
        preko Google ili Apple naloga, od njih dobijamo tvoju imejl adresu i
        ime. Lozinku nikada ne vidimo.
      </p>

      <p>
        <strong>Profil.</strong> Ime, profilna fotografija i ostali podaci koje
        sam uneseš na profilu.
      </p>

      <p>
        <strong>Oglasi.</strong> Fotografije, video snimci, cena, lokacija,
        kvadratura i opis koje uneseš kada postavljaš oglas. Ovi podaci su
        vidljivi drugim korisnicima aplikacije.
      </p>

      <p>
        <strong>Poruke.</strong> Sadržaj razgovora koje vodiš sa drugim
        korisnicima, uključujući fotografije koje pošalješ u poruci.
      </p>

      <p>
        <strong>Podešavanja.</strong> Filteri pretrage, sačuvane pretrage,
        sačuvani oglasi, jezik i tema aplikacije.
      </p>

      <p>
        <strong>Obaveštenja.</strong> Ako uključiš push obaveštenja, čuvamo
        token uređaja koji je potreban da bismo ti poslali obaveštenje.
      </p>

      <p>
        <strong>Prijave i blokiranja.</strong> Kada prijaviš oglas ili
        korisnika, ili nekoga blokiraš, čuvamo tu radnju kako bismo mogli da
        postupimo po prijavi.
      </p>

      <h2>Zašto ih koristimo</h2>
      <ul>
        <li>Da bi aplikacija radila - prikaz oglasa, poruke, obaveštenja.</li>
        <li>Da bismo te povezali sa kupcima, prodavcima i podstanarima.</li>
        <li>Da bismo održali bezbednost platforme i postupili po prijavama.</li>
        <li>Da bismo odgovorili kada nam se obratiš za podršku.</li>
        <li>
          Da bismo promovisali 100m² na društvenim mrežama - prikazujemo
          fotografije i podatke iz oglasa, bez podataka koji te identifikuju.
        </li>
        <li>
          Da bismo objavljivali zbirne statistike, na primer broj oglasa ili
          prosečnu cenu kvadrata u nekom gradu. Iz njih se ne može utvrditi ko
          si.
        </li>
      </ul>

      <p>
        Tvoje podatke <strong>ne prodajemo</strong> i ne koristimo ih za reklame
        trećih lica.
      </p>

      <h2>Promocija na društvenim mrežama</h2>

      <p>
        Oglase sa 100m² možemo prikazivati na našim nalozima na društvenim
        mrežama i u drugim materijalima kojima promovišemo aplikaciju. Za to
        koristimo fotografije i video snimke nekretnine, cenu, kvadraturu, grad
        i deo grada i opis iz oglasa.
      </p>

      <p>
        U takvim objavama ne prikazujemo tvoje ime, korisničko ime ni profilnu
        fotografiju, osim ako se sa tim izričito složiš. Broj telefona, imejl
        adresu, tačnu adresu nekretnine i tvoje poruke ne prikazujemo nikada.
        Lica ljudi i registarske tablice koje se vide na fotografijama
        zamutićemo.
      </p>

      <p>
        Ovo radimo na osnovu legitimnog interesa da promovišemo platformu. Ako ne
        želiš da tvoji oglasi budu prikazani, piši nam na{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>. Posle toga ih više nećemo
        koristiti i uklonićemo objave u kojima su prikazani.
      </p>

      <p>
        Kada sadržaj objavimo na društvenoj mreži, tu objavu obrađuje i ta mreža,
        prema svojim pravilima privatnosti.
      </p>

      <h2>Ko još ima pristup</h2>

      <p>
        Koristimo Supabase za bazu podataka, autentifikaciju i skladištenje
        fotografija, i Expo za slanje push obaveštenja. Ovi pružaoci usluga
        obrađuju podatke isključivo u naše ime.
      </p>

      <p>
        Podaci koje sam objaviš (oglas, profil, korisničko ime) vidljivi su
        ostalim korisnicima aplikacije, a fotografije i podaci iz oglasa mogu se
        pojaviti i na našim nalozima na društvenim mrežama, kako je opisano
        iznad. Sve ostalo nije javno.
      </p>

      <h2>Koliko dugo ih čuvamo</h2>

      <p>Podatke naloga čuvamo dok ti nalog postoji.</p>

      <p>
        Objave na našim društvenim mrežama u kojima je prikazan tvoj oglas mogu
        ostati i posle brisanja oglasa ili naloga, osim ako zatražiš da ih
        uklonimo.
      </p>

      <h2>Brisanje naloga</h2>

      <p>
        Nalog možeš obrisati u samoj aplikaciji, u meniju profila. Brisanjem
        naloga uklanjaju se tvoj profil, oglasi i poruke.
      </p>

      <h2>Tvoja prava</h2>

      <p>
        Imaš pravo da tražiš pristup svojim podacima, njihovu ispravku ili
        brisanje, kao i da uložiš prigovor na obradu - uključujući prikazivanje
        tvojih oglasa na našim društvenim mrežama. Zahtev pošalji na{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <p>
        Ako smatraš da tvoje podatke ne obrađujemo u skladu sa zakonom, možeš se
        obratiti Povereniku za informacije od javnog značaja i zaštitu podataka
        o ličnosti Republike Srbije.
      </p>

      <h2>Deca</h2>

      <p>
        Aplikacija nije namenjena licima mlađim od 18 godina i svesno ne
        prikupljamo njihove podatke.
      </p>

      <h2>Izmene</h2>

      <p>
        Ako izmenimo ovu politiku tako da se menja način na koji koristimo tvoje
        podatke, obavestićemo te imejlom ili obaveštenjem u aplikaciji najmanje
        14 dana pre nego što izmene počnu da važe. Svaku novu verziju
        objavljujemo na ovoj stranici, sa datumom od kada važi.
      </p>
    </>
  ),
};

const privacyEn: LegalDoc = {
  title: "Privacy Policy — 100m²",
  description: "How the 100m² app collects and uses your data.",
  h1: "Privacy Policy",
  body: (
    <>
      <p className="legal__meta">Effective from {EFFECTIVE.en}</p>

      <p>
        This policy explains what data the 100m² app collects, why it collects
        it, and what you can do about it. If anything here is unclear, write to{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <h2>What we collect</h2>

      <p>
        <strong>Account data.</strong> When you create an account we store your
        email address, username, and an encrypted form of your password. If you
        sign in with Google or Apple, we receive your email address and name
        from them - we never see your password.
      </p>

      <p>
        <strong>Profile.</strong> Your name, profile photo, and anything else
        you choose to add to your profile.
      </p>

      <p>
        <strong>Listings.</strong> Photos, videos, price, location, floor area
        and description that you enter when posting a listing. This is visible
        to other people using the app.
      </p>

      <p>
        <strong>Messages.</strong> The content of conversations you have with
        other users, including photos sent in a message.
      </p>

      <p>
        <strong>Preferences.</strong> Search filters, saved searches, saved
        listings, app language and theme.
      </p>

      <p>
        <strong>Notifications.</strong> If you turn on push notifications, we
        store the device token needed to send them.
      </p>

      <p>
        <strong>Reports and blocks.</strong> When you report a listing or a
        user, or block someone, we store that action so we can act on it.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To run the app - showing listings, messages, notifications.</li>
        <li>To connect you with buyers, sellers and renters.</li>
        <li>To keep the platform safe and act on reports.</li>
        <li>To reply when you contact support.</li>
        <li>
          To promote 100m² on social media - we show photos and details from
          listings, without anything that identifies you.
        </li>
        <li>
          To publish overall statistics, such as the number of listings or the
          average price per square metre in a city. They cannot be traced back
          to you.
        </li>
      </ul>

      <p>
        We <strong>do not sell</strong> your data and we do not use it for
        third-party advertising.
      </p>

      <h2>Promotion on social media</h2>

      <p>
        We may feature listings from 100m² on our social media accounts and in
        other material that promotes the app. For this we use the property&apos;s
        photos and videos, price, floor area, city and neighbourhood, and the
        listing description.
      </p>

      <p>
        These posts do not show your name, username or profile photo unless you
        explicitly agree. They never show your phone number, email address, the
        property&apos;s exact address or your messages. We blur people&apos;s
        faces and licence plates visible in photos.
      </p>

      <p>
        We do this on the basis of our legitimate interest in promoting the
        platform. If you do not want your listings featured, email{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>. We will stop using them and
        remove the posts that show them.
      </p>

      <p>
        Once we publish a post on a social network, that network also processes
        it under its own privacy policy.
      </p>

      <h2>Who else has access</h2>

      <p>
        We use Supabase for our database, authentication and photo storage, and
        Expo to deliver push notifications. These providers process data solely
        on our behalf.
      </p>

      <p>
        Anything you publish yourself — your listing, profile and username - is
        visible to other users of the app, and photos and details from your
        listings may also appear on our social media accounts as described
        above. Nothing else is public.
      </p>

      <h2>How long we keep it</h2>

      <p>Account data is kept for as long as your account exists.</p>

      <p>
        Posts on our social media accounts that feature your listing may stay up
        after you delete the listing or your account, unless you ask us to
        remove them.
      </p>

      <h2>Deleting your account</h2>

      <p>
        You can delete your account from inside the app, in the profile menu.
        Deleting your account removes your profile, listings and messages.
      </p>

      <h2>Your rights</h2>

      <p>
        You have the right to request access to your data, to have it corrected
        or deleted, and to object to processing - including having your
        listings featured on our social media. Send requests to{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <p>
        If you believe we are not handling your data lawfully, you can contact
        the Commissioner for Information of Public Importance and Personal Data
        Protection of the Republic of Serbia.
      </p>

      <h2>Children</h2>

      <p>
        The app is not intended for anyone under 18 and we do not knowingly
        collect their data.
      </p>

      <h2>Changes</h2>

      <p>
        If we change this policy in a way that affects how we use your data, we
        will tell you by email or in-app notification at least 14 days before
        the change takes effect. Every new version is published on this page
        with the date it takes effect.
      </p>
    </>
  ),
};

/* ----------------------------------------------------------- terms --- */

const termsSr: LegalDoc = {
  title: "Uslovi korišćenja — 100m²",
  description: "Pravila korišćenja aplikacije 100m².",
  h1: "Uslovi korišćenja",
  body: (
    <>
      <p className="legal__meta">Važe od {EFFECTIVE.sr}</p>

      <p>
        Korišćenjem aplikacije 100m² prihvataš ova pravila. Ako se s njima ne
        slažeš, nemoj koristiti aplikaciju.
      </p>

      <h2>Šta je 100m²</h2>

      <p>
        100m² je platforma na kojoj korisnici objavljuju oglase za prodaju i
        izdavanje nekretnina i međusobno stupaju u kontakt. Mi nismo agencija za
        nekretnine, nismo strana u ugovoru između korisnika i ne posredujemo u
        transakcijama.
      </p>

      <h2>Nalog</h2>

      <ul>
        <li>Za korišćenje aplikacije moraš imati najmanje 18 godina.</li>
        <li>Podaci koje uneseš prilikom registracije moraju biti tačni.</li>
        <li>Odgovoran si za čuvanje pristupnih podataka svog naloga.</li>
        <li>Nalog možeš obrisati u bilo kom trenutku, u meniju profila.</li>
      </ul>

      <h2>Sadržaj koji objavljuješ</h2>

      <p>
        Ti si odgovoran za sve što objaviš - fotografije, video snimke, opise i
        poruke. Objavljivanjem potvrđuješ da imaš pravo na taj sadržaj i daješ
        nam besplatnu, neisključivu dozvolu da ga prikazujemo u aplikaciji i na
        sajtu 100m².
      </p>

      <p>
        Za oglase ta dozvola obuhvata i korišćenje fotografija, video snimaka i
        podataka iz oglasa za promociju 100m² na našim nalozima na društvenim
        mrežama i u drugim promotivnim materijalima. Pritom ih možemo iseći,
        skratiti ili prilagoditi formatu objave. Poruke nikada ne koristimo za
        promociju, a tvoje lične podatke u promotivnim objavama ne prikazujemo
        bez tvog izričitog pristanka.
      </p>

      <p>
        Ako ne želiš da tvoji oglasi budu prikazani, piši nam na{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>: prestaćemo da ih koristimo i
        uklonićemo objave u kojima su prikazani. Više o tome piše u{" "}
        <a href="/privacy-policy">Politici privatnosti</a>.
      </p>

      <p>
        <strong>
          Postoji nulta tolerancija prema uvredljivom sadržaju i prema nasilnim
          korisnicima.
        </strong>{" "}
        Sadržaj koji je uvredljiv, nepristojan, govor mržnje, preteći,
        uznemiravajući ili na drugi način neprimeren nije dozvoljen nigde u
        aplikaciji 100m² — ni u oglasima, ni na fotografijama i video snimcima,
        ni u porukama. Nalozi koji objavljuju takav sadržaj ili zlostavljaju
        druge korisnike biće uklonjeni.
      </p>

      <p>Nije dozvoljeno objavljivati:</p>

      <ul>
        <li>lažne oglase ili nekretnine kojima ne raspolažeš;</li>
        <li>netačne podatke o ceni, kvadraturi ili lokaciji;</li>
        <li>tuđe fotografije bez dozvole;</li>
        <li>uvredljiv, diskriminatoran ili nezakonit sadržaj;</li>
        <li>tuđe lične podatke bez pristanka;</li>
        <li>reklame i sadržaj koji nije u vezi sa nekretninama.</li>
      </ul>

      <h2>Prijave i uklanjanje sadržaja</h2>

      <p>
        Svaki oglas i svakog korisnika možeš prijaviti ili blokirati direktno u
        aplikaciji. Blokiranjem korisnika njegovi oglasi i poruke odmah nestaju
        iz tvog feeda. Aplikacija takođe automatski filtrira uvredljive reči i
        neće objaviti oglas niti poslati poruku koja ih sadrži. Prijave
        pregledamo, uklanjamo sadržaj koji krši ova pravila i ograničavamo ili
        ukidamo naloge koji ih krše.
      </p>

      <h2>Cena</h2>

      <p>
        Korišćenje aplikacije je trenutno besplatno. Ako u budućnosti uvedemo
        naplatu pojedinih funkcija, o tome ćemo te obavestiti unapred.
      </p>

      <h2>Odgovornost</h2>

      <p>
        Oglase objavljuju korisnici i mi ne proveravamo njihovu tačnost. Pre
        bilo kakvog dogovora ili plaćanja proveri nekretninu i drugu stranu.
      </p>

      <h2>Izmene usluge i uslova</h2>

      <p>
        Možemo menjati funkcionalnosti aplikacije i ove uslove. O važnijim
        izmenama uslova obavestićemo te imejlom ili obaveštenjem u aplikaciji
        najmanje 14 dana pre nego što počnu da važe. Nova verzija se objavljuje
        na ovoj stranici, sa datumom od kada važi. Ako nastaviš da koristiš
        aplikaciju posle tog datuma, prihvataš nove uslove; ako se s njima ne
        slažeš, možeš obrisati nalog.
      </p>

      <h2>Merodavno pravo</h2>

      <p>Na ove uslove primenjuje se pravo Republike Srbije.</p>

      <h2>Kontakt</h2>

      <p>
        Pitanja šalji na <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>
    </>
  ),
};

const termsEn: LegalDoc = {
  title: "Terms of Service — 100m²",
  description: "The rules for using the 100m² app.",
  h1: "Terms of Service",
  body: (
    <>
      <p className="legal__meta">Effective from {EFFECTIVE.en}</p>

      <p>
        By using the 100m² app you accept these terms. If you do not agree with
        them, please do not use the app.
      </p>

      <h2>What 100m² is</h2>

      <p>
        100m² is a platform where users post listings to sell or rent property
        and get in touch with each other. We are not an estate agency, we are
        not a party to any agreement between users, and we do not broker
        transactions.
      </p>

      <h2>Your account</h2>

      <ul>
        <li>You must be at least 18 years old to use the app.</li>
        <li>The details you provide at registration must be accurate.</li>
        <li>You are responsible for keeping your login details secure.</li>
        <li>You can delete your account at any time from the profile menu.</li>
      </ul>

      <h2>Content you post</h2>

      <p>
        You are responsible for everything you post - photos, videos,
        descriptions and messages. By posting, you confirm you have the right to
        that content and give us a free, non-exclusive permission to display it
        in the app and on the 100m² website.
      </p>

      <p>
        For listings, that permission also covers using the listing&apos;s
        photos, videos and details to promote 100m² on our social media accounts
        and in other promotional material. We may crop, shorten or adapt them to
        fit the post. We never use messages for promotion, and we do not show
        your personal data in promotional posts without your explicit consent.
      </p>

      <p>
        If you do not want your listings featured, email{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>: we will stop using them and
        remove the posts that show them. Our{" "}
        <a href="/en/privacy-policy">Privacy Policy</a> has the details.
      </p>

      <p>
        <strong>
          There is zero tolerance for objectionable content and for abusive
          users.
        </strong>{" "}
        Content that is offensive, obscene, hateful, threatening, harassing or
        otherwise objectionable is not permitted anywhere in 100m² - in
        listings, photos, videos or chat messages. Accounts that post such
        content, or that abuse other users, are removed.
      </p>

      <p>You may not post:</p>

      <ul>
        <li>fake listings, or property you have no right to offer;</li>
        <li>inaccurate price, floor area or location details;</li>
        <li>other people&apos;s photos without permission;</li>
        <li>abusive, discriminatory or unlawful content;</li>
        <li>other people&apos;s personal data without their consent;</li>
        <li>advertising or content unrelated to property.</li>
      </ul>

      <h2>Reports and content removal</h2>

      <p>
        You can report or block any listing or user directly in the app.
        Blocking a user immediately removes their listings and messages from
        your feed. The app also filters offensive language automatically and
        refuses to publish listings or send messages that contain it. We review
        reports, remove content that breaches these rules, and restrict or close
        accounts that breach them.
      </p>

      <h2>Cost</h2>

      <p>
        The app is currently free to use. If we introduce charges for any
        feature in future, we will tell you in advance.
      </p>

      <h2>Liability</h2>

      <p>
        Listings are posted by users and we do not verify their accuracy. Check
        the property and the other party before making any agreement or payment.
      </p>

      <h2>Changes to the service and these terms</h2>

      <p>
        We may change the app&apos;s features and these terms. We will tell you
        about important changes to the terms by email or in-app notification at
        least 14 days before they take effect. New versions are published on
        this page with the date they take effect. If you keep using the app
        after that date, you accept the new terms; if you do not agree, you can
        delete your account.
      </p>

      <h2>Governing law</h2>

      <p>These terms are governed by the law of the Republic of Serbia.</p>

      <h2>Contact</h2>

      <p>
        Send questions to <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>
    </>
  ),
};

/* -------------------------------------------------- delete account --- */
// Linked from the Play Store listing as the data-deletion URL — keep the
// address stable. Ported from flatswipe/web/delete-account.html, plus the
// web app's own way to delete.

const deleteAccountSr: LegalDoc = {
  title: "Brisanje naloga — 100m²",
  description: "Kako da obrišeš svoj 100m² nalog i koji se podaci brišu.",
  h1: "Brisanje naloga",
  body: (
    <>
      <p>
        Ova stranica objašnjava kako da obrišeš svoj nalog u aplikaciji{" "}
        <strong>100m²</strong> i koji se podaci pritom brišu. Nalog možeš
        obrisati sam, u aplikaciji ili na sajtu, bez slanja zahteva.
      </p>

      <h2>Brisanje u aplikaciji</h2>
      <ol>
        <li>Otvori aplikaciju 100m² i prijavi se.</li>
        <li>
          Idi na karticu <strong>Profil</strong>.
        </li>
        <li>
          Otvori meni i izaberi <strong>Obriši nalog</strong>.
        </li>
        <li>Potvrdi brisanje.</li>
      </ol>

      <h2>Brisanje na sajtu</h2>
      <ol>
        <li>
          Prijavi se na <a href="/login">100-kvadrata.rs</a>.
        </li>
        <li>
          Otvori <strong>Profil</strong>, pa meni u gornjem desnom uglu.
        </li>
        <li>
          Izaberi <strong>Obriši nalog</strong> i potvrdi.
        </li>
      </ol>

      <p>
        Nalog se briše odmah. Posle toga se ne možeš prijaviti istim podacima i
        brisanje se ne može poništiti.
      </p>

      <h2>Ako više nemaš pristup nalogu</h2>
      <p>
        Pošalji zahtev sa e-adrese kojom si se registrovao na{" "}
        <a href={`mailto:${OFFICE}`}>{OFFICE}</a>, sa naslovom „Brisanje naloga“.
        Zahtev obrađujemo u roku od 30 dana.
      </p>

      <h2>Šta se briše</h2>
      <ul>
        <li>nalog i podaci za prijavu (e-adresa)</li>
        <li>profil: korisničko ime, ime, opis, linkovi ka društvenim mrežama i profilna slika</li>
        <li>svi tvoji oglasi, zajedno sa fotografijama i video snimcima</li>
        <li>poruke koje si poslao i prilozi uz njih</li>
        <li>komentari, lajkovi, sačuvani oglasi i sačuvane pretrage</li>
        <li>token uređaja za push obaveštenja</li>
      </ul>

      <h2>Brisanje pojedinačnih podataka</h2>
      <p>
        Ne moraš da obrišeš ceo nalog. Možeš da obrišeš pojedinačan oglas,
        zajedno sa njegovim fotografijama i snimcima, i da izmeniš ili ukloniš
        podatke sa svog profila. Za brisanje drugih podataka bez gašenja naloga
        piši nam na <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <h2>Šta zadržavamo</h2>
      <p>
        Prijave koje su drugi korisnici podneli protiv tvog naloga zadržavamo
        radi bezbednosti platforme, ali bez podataka koji te identifikuju.
        Podatke možemo zadržati i duže ako to od nas zahteva zakon.
      </p>
      <p>
        Objave na našim društvenim mrežama u kojima je prikazan neki tvoj oglas,
        bez tvojih ličnih podataka, ostaju i posle brisanja naloga. Ako želiš da
        ih uklonimo, piši nam na <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>
      <p>
        Više o obradi podataka piše u <a href="/privacy-policy">Politici privatnosti</a>.
      </p>
    </>
  ),
};

const deleteAccountEn: LegalDoc = {
  title: "Delete your account — 100m²",
  description: "How to delete your 100m² account and what data is removed.",
  h1: "Delete your account",
  body: (
    <>
      <p>
        This page explains how to delete your <strong>100m²</strong> account and
        what data is removed. You can delete the account yourself, in the app or
        on the website — no request needed.
      </p>

      <h2>Deleting in the app</h2>
      <ol>
        <li>Open the 100m² app and sign in.</li>
        <li>
          Go to the <strong>Profile</strong> tab.
        </li>
        <li>
          Open the menu and choose <strong>Delete account</strong>.
        </li>
        <li>Confirm.</li>
      </ol>

      <h2>Deleting on the website</h2>
      <ol>
        <li>
          Sign in at <a href="/en/login">100-kvadrata.rs</a>.
        </li>
        <li>
          Open <strong>Profile</strong>, then the menu in the top right corner.
        </li>
        <li>
          Choose <strong>Delete account</strong> and confirm.
        </li>
      </ol>

      <p>
        The account is deleted immediately. You will no longer be able to sign
        in with the same credentials, and the deletion cannot be undone.
      </p>

      <h2>If you no longer have access to your account</h2>
      <p>
        Email <a href={`mailto:${OFFICE}`}>{OFFICE}</a> from the address you
        registered with, using the subject “Delete account”. We process requests
        within 30 days.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>your account and sign-in details (email address)</li>
        <li>your profile: username, name, bio, social links and profile picture</li>
        <li>all of your listings, including their photos and videos</li>
        <li>messages you sent and their attachments</li>
        <li>comments, likes, saved listings and saved searches</li>
        <li>your device push notification token</li>
      </ul>

      <h2>Deleting individual data</h2>
      <p>
        You do not have to delete the whole account. You can delete an
        individual listing, together with its photos and videos, and edit or
        remove details on your profile. To have other data deleted without
        closing your account, email <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <h2>What we keep</h2>
      <p>
        Reports other users filed about your account are kept for platform
        safety, without data that identifies you. We may also retain data longer
        where the law requires it.
      </p>
      <p>
        Posts on our social media accounts that featured one of your listings,
        without your personal data, stay up after the account is deleted. To
        have them removed, email <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>
      <p>
        Our <a href="/en/privacy-policy">Privacy Policy</a> explains how we
        handle data in general.
      </p>
    </>
  ),
};

export const privacy: Record<Locale, LegalDoc> = { sr: privacySr, en: privacyEn };
export const terms: Record<Locale, LegalDoc> = { sr: termsSr, en: termsEn };
export const deleteAccount: Record<Locale, LegalDoc> = { sr: deleteAccountSr, en: deleteAccountEn };
