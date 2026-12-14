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
        Ova politika objašnjava koje podatke aplikacija i sajt 100m² prikupljaju,
        zašto ih prikupljaju i šta ti možeš da uradiš s njima. Pisana je da bude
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
        <strong>Profil.</strong> Ime, profilna fotografija, opis, grad, naziv
        agencije, sajt i linkovi ka Instagramu i YouTube-u - sve što sam
        uneseš na profilu. Ovi podaci su vidljivi drugim korisnicima.
      </p>

      <p>
        <strong>Broj telefona.</strong> Ako ga uneseš, sam biraš da li je
        vidljiv drugim korisnicima. Ako nije javan, drugi korisnici ga ne vide.
      </p>

      <p>
        <strong>Oglasi.</strong> Fotografije, video snimci, cena, lokacija,
        kvadratura, opis i ostali detalji koje uneseš kada postavljaš oglas. Ovi
        podaci su vidljivi svima koji koriste aplikaciju ili sajt, i bez naloga.
      </p>

      <p>
        <strong>Poruke.</strong> Sadržaj razgovora koje vodiš sa drugim
        korisnicima, uključujući fotografije i video snimke koje pošalješ u
        poruci. Tvoje poruke ne čitamo, osim kada je to potrebno da bismo
        postupili po prijavi ili kada to zahteva zakon.
      </p>

      <p>
        <strong>Pregledi oglasa.</strong> Kada vidiš oglas, beležimo pregled da
        bismo vlasniku oglasa pokazali koliko puta je viđen. Ako si prijavljen,
        pregled vezujemo za tvoj nalog, a ako nisi, za nasumični identifikator
        sačuvan na tvom uređaju. Vlasnik oglasa vidi samo ukupan broj pregleda,
        ne i ko je oglas pogledao.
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

      <p>
        <strong>Utisci i podrška.</strong> Kada nam pošalješ utisak iz
        aplikacije, čuvamo poruku, verziju aplikacije, platformu i ekran sa kog
        si je poslao. Kada nam pišeš imejlom, čuvamo prepisku.
      </p>

      <p>
        <strong>Tehnički podaci.</strong> Serveri naših pružalaca usluga beleže
        IP adresu, vreme pristupa i podatke o uređaju ili pregledaču. Koristimo
        ih samo za rad i bezbednost usluge.
      </p>

      <p>
        <strong>Dozvole na uređaju.</strong> Aplikacija traži pristup kameri,
        mikrofonu i fotografijama samo kada želiš da snimiš ili dodaš
        fotografiju ili video. Ne pristupamo lokaciji tvog uređaja ni tvojim
        kontaktima.
      </p>

      <p>
        <strong>Kolačići i lokalno skladište.</strong> Sajt koristi kolačiće
        neophodne za prijavu. U lokalnom skladištu pregledača, odnosno uređaja,
        pamtimo tvoja podešavanja, nedovršen oglas i nasumični identifikator za
        brojanje pregleda. Ne koristimo kolačiće za reklame niti alate za
        praćenje trećih lica.
      </p>

      <h2>Zašto ih koristimo i na kom osnovu</h2>
      <ul>
        <li>
          <strong>Da bi usluga radila</strong> - nalog, prikaz oglasa, poruke i
          povezivanje sa kupcima, prodavcima i podstanarima. Osnov: izvršenje
          ugovora sa tobom, odnosno Uslova korišćenja.
        </li>
        <li>
          <strong>Push obaveštenja.</strong> Osnov: tvoj pristanak, koji možeš
          povući u bilo kom trenutku u podešavanjima telefona.
        </li>
        <li>
          <strong>Bezbednost platforme</strong> - postupanje po prijavama,
          blokiranje i filtriranje uvredljivog sadržaja. Osnov: naš legitimni
          interes da platforma bude bezbedna.
        </li>
        <li>
          <strong>Brojanje pregleda oglasa.</strong> Osnov: legitimni interes da
          oglašivačima pokažemo koliko je oglas zanimljiv.
        </li>
        <li>
          <strong>Podrška i utisci</strong> - odgovori na tvoja pitanja i
          poboljšanje aplikacije. Osnov: legitimni interes.
        </li>
        <li>
          <strong>Važna obaveštenja</strong> o nalogu i o izmenama ovih pravila,
          imejlom ili u aplikaciji. Osnov: izvršenje ugovora i zakonska obaveza.
        </li>
        <li>
          <strong>Promocija 100m²</strong> na društvenim mrežama i zbirne
          statistike, na primer broj oglasa ili prosečna cena kvadrata u nekom
          gradu. Iz statistika se ne može utvrditi ko si. Osnov: legitimni
          interes da promovišemo platformu.
        </li>
        <li>
          <strong>Kada to zahteva zakon</strong>, na primer po nalogu suda ili
          drugog državnog organa. Osnov: zakonska obaveza.
        </li>
      </ul>

      <p>
        Tvoje podatke <strong>ne prodajemo</strong> i ne koristimo ih za reklame
        trećih lica. Reklamne imejlove šaljemo samo onima koji se na njih
        izričito prijave.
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
        Koristimo sledeće pružaoce usluga. Oni obrađuju podatke isključivo u naše
        ime i po našim uputstvima:
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> - baza podataka, prijava i čuvanje
          fotografija i video snimaka;
        </li>
        <li>
          <strong>Vercel</strong> - hosting sajta;
        </li>
        <li>
          <strong>Expo, Google (Firebase Cloud Messaging) i Apple</strong> -
          dostava push obaveštenja;
        </li>
        <li>
          <strong>Brevo</strong> - slanje imejlova.
        </li>
      </ul>

      <p>
        Ako se prijaviš preko Google ili Apple naloga, ta kompanija nam prosleđuje
        tvoju imejl adresu i ime, a podatke o samoj prijavi obrađuje prema svojoj
        politici privatnosti.
      </p>

      <p>
        Podaci koje sam objaviš (oglas, profil, korisničko ime i broj telefona,
        ako je javan) vidljivi su ostalim korisnicima, a fotografije i podaci iz
        oglasa mogu se pojaviti i na našim nalozima na društvenim mrežama, kako je
        opisano iznad. Sve ostalo nije javno.
      </p>

      <p>
        Podatke dajemo državnim organima samo kada to od nas zahteva zakon.
      </p>

      <h2>Prenos podataka van Srbije</h2>

      <p>
        Neki od ovih pružalaca usluga obrađuju podatke van Srbije, u Evropskoj
        uniji i u Sjedinjenim Američkim Državama. Takav prenos vršimo samo uz
        mere zaštite koje predviđa Zakon o zaštiti podataka o ličnosti, kao što
        su standardne ugovorne klauzule.
      </p>

      <h2>Koliko dugo ih čuvamo</h2>
      <ul>
        <li>
          Podatke naloga, profila i poruka čuvamo dok ti nalog postoji. Oglas
          čuvamo dok ga ne obrišeš ili dok ne obrišeš nalog.
        </li>
        <li>Preglede oglasa čuvamo dok oglas postoji.</li>
        <li>
          Utiske koje nam pošalješ iz aplikacije čuvamo i posle brisanja naloga,
          ali bez veze sa tvojim nalogom.
        </li>
        <li>
          Prijave koje su drugi korisnici podneli protiv tvog naloga čuvamo radi
          bezbednosti platforme, bez podataka koji te identifikuju.
        </li>
        <li>
          Tehničke podatke naši pružaoci usluga čuvaju kratko, radi bezbednosti i
          otklanjanja grešaka.
        </li>
        <li>
          Objave na našim društvenim mrežama u kojima je prikazan tvoj oglas mogu
          ostati i posle brisanja oglasa ili naloga, osim ako zatražiš da ih
          uklonimo.
        </li>
        <li>Podatke možemo čuvati i duže kada to od nas zahteva zakon.</li>
      </ul>

      <h2>Brisanje naloga</h2>

      <p>
        Nalog možeš obrisati u samoj aplikaciji ili na sajtu, u meniju profila.
        Brisanjem naloga uklanjaju se tvoj profil, oglasi i poruke. Detalji su na
        stranici <a href="/delete-account">Brisanje naloga</a>.
      </p>

      <h2>Tvoja prava</h2>

      <p>Imaš pravo da:</p>
      <ul>
        <li>tražiš pristup svojim podacima i njihovu kopiju;</li>
        <li>tražiš ispravku netačnih podataka;</li>
        <li>tražiš brisanje podataka;</li>
        <li>tražiš ograničenje obrade;</li>
        <li>
          dobiješ svoje podatke u strukturisanom, mašinski čitljivom obliku
          (prenosivost);
        </li>
        <li>
          uložiš prigovor na obradu zasnovanu na legitimnom interesu -
          uključujući prikazivanje tvojih oglasa na našim društvenim mrežama;
        </li>
        <li>
          povučeš pristanak u bilo kom trenutku, na primer isključivanjem push
          obaveštenja. To ne utiče na obradu pre povlačenja.
        </li>
      </ul>

      <p>
        Zahtev pošalji na <a href={`mailto:${OFFICE}`}>{OFFICE}</a>. Odgovorićemo
        u roku od 30 dana.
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
        This policy explains what data the 100m² app and website collect, why
        they collect it, and what you can do about it. If anything here is
        unclear, write to <a href={`mailto:${OFFICE}`}>{OFFICE}</a>.
      </p>

      <h2>What we collect</h2>

      <p>
        <strong>Account data.</strong> When you create an account we store your
        email address, username, and an encrypted form of your password. If you
        sign in with Google or Apple, we receive your email address and name
        from them - we never see your password.
      </p>

      <p>
        <strong>Profile.</strong> Your name, profile photo, bio, city, agency
        name, website, and Instagram and YouTube links - whatever you choose to
        add to your profile. Other users can see these.
      </p>

      <p>
        <strong>Phone number.</strong> If you add one, you choose whether other
        users can see it. If it is not public, other users cannot see it.
      </p>

      <p>
        <strong>Listings.</strong> Photos, videos, price, location, floor area,
        description and other details you enter when posting a listing. These
        are visible to anyone using the app or website, including people
        without an account.
      </p>

      <p>
        <strong>Messages.</strong> The content of conversations you have with
        other users, including photos and videos sent in a message. We do not
        read your messages unless we need to in order to act on a report, or
        the law requires it.
      </p>

      <p>
        <strong>Listing views.</strong> When you see a listing, we record a
        view so we can show its owner how many times it was seen. If you are
        signed in, the view is linked to your account; if not, to a random
        identifier stored on your device. The owner only sees the total number
        of views, not who viewed the listing.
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

      <p>
        <strong>Feedback and support.</strong> When you send feedback from the
        app, we store your message, the app version, your platform and the
        screen you sent it from. When you email us, we keep the correspondence.
      </p>

      <p>
        <strong>Technical data.</strong> Our providers&apos; servers log your IP
        address, the time of access and device or browser details. We use these
        only to run and secure the service.
      </p>

      <p>
        <strong>Device permissions.</strong> The app asks for access to your
        camera, microphone and photos only when you want to take or add a photo
        or video. We do not access your device&apos;s location or your
        contacts.
      </p>

      <p>
        <strong>Cookies and local storage.</strong> The website uses cookies
        that are needed to keep you signed in. In your browser&apos;s or
        device&apos;s local storage we keep your preferences, an unfinished
        listing and the random identifier used to count views. We do not use
        advertising cookies or third-party tracking tools.
      </p>

      <h2>Why we use it, and on what basis</h2>
      <ul>
        <li>
          <strong>To run the service</strong> - your account, showing listings,
          messages, and connecting you with buyers, sellers and renters. Basis:
          performing our contract with you, that is the Terms of Service.
        </li>
        <li>
          <strong>Push notifications.</strong> Basis: your consent, which you
          can withdraw at any time in your phone&apos;s settings.
        </li>
        <li>
          <strong>Keeping the platform safe</strong> - acting on reports,
          blocking, and filtering offensive content. Basis: our legitimate
          interest in a safe platform.
        </li>
        <li>
          <strong>Counting listing views.</strong> Basis: our legitimate
          interest in showing advertisers how much interest a listing gets.
        </li>
        <li>
          <strong>Support and feedback</strong> - answering your questions and
          improving the app. Basis: legitimate interest.
        </li>
        <li>
          <strong>Important notices</strong> about your account and changes to
          these rules, by email or in the app. Basis: performing our contract
          and legal obligation.
        </li>
        <li>
          <strong>Promoting 100m²</strong> on social media, and overall
          statistics such as the number of listings or the average price per
          square metre in a city. The statistics cannot be traced back to you.
          Basis: our legitimate interest in promoting the platform.
        </li>
        <li>
          <strong>When the law requires it</strong>, for example on the order of
          a court or another public authority. Basis: legal obligation.
        </li>
      </ul>

      <p>
        We <strong>do not sell</strong> your data and we do not use it for
        third-party advertising. We only send promotional emails to people who
        explicitly sign up for them.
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
        We use the following service providers. They process data solely on our
        behalf and on our instructions:
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> - database, sign-in, and storage of photos
          and videos;
        </li>
        <li>
          <strong>Vercel</strong> - website hosting;
        </li>
        <li>
          <strong>Expo, Google (Firebase Cloud Messaging) and Apple</strong> -
          delivering push notifications;
        </li>
        <li>
          <strong>Brevo</strong> - sending emails.
        </li>
      </ul>

      <p>
        If you sign in with Google or Apple, that company passes us your email
        address and name, and handles the sign-in itself under its own privacy
        policy.
      </p>

      <p>
        Anything you publish yourself - your listing, profile, username and
        phone number if you made it public - is visible to other users, and
        photos and details from your listings may also appear on our social
        media accounts as described above. Nothing else is public.
      </p>

      <p>
        We only give data to public authorities when the law requires us to.
      </p>

      <h2>Transfers outside Serbia</h2>

      <p>
        Some of these providers process data outside Serbia, in the European
        Union and the United States. We only make such transfers with the
        safeguards required by the Serbian Law on Personal Data Protection, such
        as standard contractual clauses.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>
          Account, profile and message data are kept for as long as your account
          exists. A listing is kept until you delete it or your account.
        </li>
        <li>Listing views are kept for as long as the listing exists.</li>
        <li>
          Feedback you send from the app is kept after your account is deleted,
          but no longer linked to it.
        </li>
        <li>
          Reports other users filed about your account are kept for platform
          safety, without data that identifies you.
        </li>
        <li>
          Our providers keep technical data briefly, for security and fixing
          errors.
        </li>
        <li>
          Posts on our social media accounts that feature your listing may stay
          up after you delete the listing or your account, unless you ask us to
          remove them.
        </li>
        <li>We may keep data longer where the law requires it.</li>
      </ul>

      <h2>Deleting your account</h2>

      <p>
        You can delete your account in the app or on the website, from the
        profile menu. Deleting your account removes your profile, listings and
        messages. The <a href="/en/delete-account">Delete your account</a> page
        has the details.
      </p>

      <h2>Your rights</h2>

      <p>You have the right to:</p>
      <ul>
        <li>access your data and get a copy of it;</li>
        <li>have inaccurate data corrected;</li>
        <li>have your data deleted;</li>
        <li>restrict how we process it;</li>
        <li>
          receive your data in a structured, machine-readable format
          (portability);
        </li>
        <li>
          object to processing based on legitimate interest - including having
          your listings featured on our social media;
        </li>
        <li>
          withdraw consent at any time, for example by turning off push
          notifications. This does not affect processing before you withdrew it.
        </li>
      </ul>

      <p>
        Send requests to <a href={`mailto:${OFFICE}`}>{OFFICE}</a>. We will reply
        within 30 days.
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
        Korišćenjem aplikacije ili sajta 100m² prihvataš ova pravila. Ako se s
        njima ne slažeš, nemoj koristiti uslugu.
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
        <li>
          Ako oglase objavljuješ kao agencija za nekretnine, sam si odgovoran za
          obaveze koje imaš kao posrednik po zakonu.
        </li>
        <li>
          Ne smeš da napraviš novi nalog ako smo ti prethodni ukinuli ili
          ograničili.
        </li>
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

      <h2>Zabranjeno korišćenje</h2>

      <p>Nije dozvoljeno:</p>

      <ul>
        <li>
          automatski prikupljati oglase, fotografije ili podatke korisnika
          (scraping, botovi i slični alati);
        </li>
        <li>preuzimati tuđe oglase i objavljivati ih na drugim mestima;</li>
        <li>
          koristiti kontakt podatke drugih korisnika za reklame, neželjene
          poruke ili bilo šta što nije u vezi sa oglasom;
        </li>
        <li>lažno se predstavljati kao druga osoba, agencija ili kao 100m²;</li>
        <li>
          ometati rad usluge, zaobilaziti njene zaštite ili pristupati tuđim
          nalozima i podacima.
        </li>
      </ul>

      <h2>Prijave i uklanjanje sadržaja</h2>

      <p>
        Svaki oglas i svakog korisnika možeš prijaviti ili blokirati direktno u
        aplikaciji. Blokiranjem korisnika njegovi oglasi i poruke odmah nestaju
        iz tvog feeda. Aplikacija takođe automatski filtrira uvredljive reči i
        neće objaviti oglas niti poslati poruku koja ih sadrži. Prijave
        pregledamo, uklanjamo sadržaj koji krši ova pravila i ograničavamo ili
        ukidamo naloge koji ih krše. Kada je kršenje ozbiljno ili kada to
        zahteva zakon, to možemo uraditi i bez prethodnog upozorenja.
      </p>

      <h2>Redosled oglasa</h2>

      <p>
        Oglase podrazumevano prikazujemo od najnovijih. Kada filtriraš ili
        sortiraš oglase, prvo se prikazuju oglasi prodavaca sa oznakom
        „Exclusive“, a zatim ostali, po redosledu koji si izabrao. Oznaku
        „Exclusive“ dodeljujemo mi i korisnici je ne mogu sami uključiti.
      </p>

      <h2>Cena</h2>

      <p>
        Korišćenje aplikacije je trenutno besplatno. Ako u budućnosti uvedemo
        naplatu pojedinih funkcija, o tome ćemo te obavestiti unapred.
      </p>

      <h2>Odgovornost</h2>

      <p>
        Oglase objavljuju korisnici i mi ne proveravamo njihovu tačnost,
        vlasništvo nad nekretninom ni identitet oglašivača. Pre bilo kakvog
        dogovora ili plaćanja proveri nekretninu, dokumentaciju i drugu stranu.
        Nikada ne plaćaj kaparu ili depozit pre nego što vidiš nekretninu.
      </p>

      <p>
        Nismo strana u dogovorima između korisnika i ne odgovaramo za njih, kao
        ni za štetu koja iz njih nastane.
      </p>

      <p>
        Uslugu pružamo takvu kakva jeste. Trudimo se da radi bez prekida, ali ne
        garantujemo da će uvek biti dostupna i bez grešaka, i možemo je
        privremeno zaustaviti radi održavanja.
      </p>

      <p>
        U meri u kojoj to zakon dozvoljava, ne odgovaramo za posrednu štetu ni
        za izmaklu korist. Ovo ne ograničava našu odgovornost za štetu koju
        prouzrokujemo namerno ili krajnjom nepažnjom, niti prava koja ti kao
        potrošaču pripadaju po zakonu.
      </p>

      <h2>Prava na aplikaciju</h2>

      <p>
        Aplikacija, sajt, naziv i logo 100m² i njihov dizajn pripadaju nama.
        Ne smeš ih kopirati ni koristiti van uobičajenog korišćenja usluge bez
        naše dozvole.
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

      <h2>Merodavno pravo i sporovi</h2>

      <p>
        Na ove uslove primenjuje se pravo Republike Srbije. Sporove ćemo
        pokušati da rešimo dogovorom, a ako to ne uspe, nadležan je sud u
        Republici Srbiji.
      </p>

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
        By using the 100m² app or website you accept these terms. If you do not
        agree with them, please do not use the service.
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
        <li>
          If you post listings as an estate agency, you are responsible for the
          obligations the law places on you as an agent.
        </li>
        <li>
          You may not create a new account if we closed or restricted your
          previous one.
        </li>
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

      <h2>Forbidden uses</h2>

      <p>You may not:</p>

      <ul>
        <li>
          collect listings, photos or user data automatically (scraping, bots
          and similar tools);
        </li>
        <li>copy other people&apos;s listings and publish them elsewhere;</li>
        <li>
          use other users&apos; contact details for advertising, spam or
          anything unrelated to a listing;
        </li>
        <li>impersonate another person, an agency or 100m²;</li>
        <li>
          interfere with the service, get around its protections, or access
          other people&apos;s accounts or data.
        </li>
      </ul>

      <h2>Reports and content removal</h2>

      <p>
        You can report or block any listing or user directly in the app.
        Blocking a user immediately removes their listings and messages from
        your feed. The app also filters offensive language automatically and
        refuses to publish listings or send messages that contain it. We review
        reports, remove content that breaches these rules, and restrict or close
        accounts that breach them. Where a breach is serious or the law
        requires it, we may do so without prior warning.
      </p>

      <h2>Order of listings</h2>

      <p>
        By default, listings are shown newest first. When you filter or sort
        listings, those from sellers with the “Exclusive” badge come first,
        followed by the rest in the order you chose. We award the “Exclusive”
        badge; users cannot turn it on themselves.
      </p>

      <h2>Cost</h2>

      <p>
        The app is currently free to use. If we introduce charges for any
        feature in future, we will tell you in advance.
      </p>

      <h2>Liability</h2>

      <p>
        Listings are posted by users and we do not verify their accuracy,
        ownership of the property or the advertiser&apos;s identity. Check the
        property, its documents and the other party before making any agreement
        or payment. Never pay a deposit before you have seen the property.
      </p>

      <p>
        We are not a party to agreements between users and are not responsible
        for them, or for any loss that results from them.
      </p>

      <p>
        We provide the service as it is. We work to keep it running without
        interruption, but we do not guarantee it will always be available or
        free of errors, and we may pause it for maintenance.
      </p>

      <p>
        To the extent the law allows, we are not liable for indirect loss or
        lost profit. This does not limit our liability for harm we cause
        intentionally or through gross negligence, or the rights you have as a
        consumer under the law.
      </p>

      <h2>Rights in the app</h2>

      <p>
        The app, the website, the 100m² name and logo, and their design belong
        to us. You may not copy or use them beyond normal use of the service
        without our permission.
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

      <h2>Governing law and disputes</h2>

      <p>
        These terms are governed by the law of the Republic of Serbia. We will
        try to settle any dispute by agreement; if that fails, the competent
        court in the Republic of Serbia will decide it.
      </p>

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
        Utiske koje si nam poslao iz aplikacije zadržavamo, ali bez veze sa
        tvojim nalogom. Podatke možemo zadržati i duže ako to od nas zahteva
        zakon.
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
        safety, without data that identifies you. Feedback you sent from the
        app is kept, but no longer linked to your account. We may also retain
        data longer where the law requires it.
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
