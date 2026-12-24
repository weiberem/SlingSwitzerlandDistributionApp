import type { Locale } from "@/i18n/config";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  description: string;
  sections: LegalSection[];
}

/** Datum der letzten inhaltlichen Änderung der Rechtstexte. */
export const LEGAL_UPDATED = "2026-12-24";

export const imprint: Record<Locale, LegalDocument> = {
  de: {
    title: "Impressum",
    description: "Anbieter, Kontakt und rechtliche Hinweise von Sling Aircraft Switzerland.",
    sections: [
      {
        heading: "Technische Angaben",
        paragraphs: [
          "Leistungsdaten, Abbildungen und Ausstattungen auf dieser Website beruhen auf Angaben des Herstellers. Sie dienen der Information und sind keine verbindliche Zusicherung. Massgebend sind das Angebot, die Herstellerunterlagen und das Flughandbuch des jeweiligen Flugzeugs.",
          "Die Informationen zum Eigenbau in der Schweiz ersetzen keine Auskunft des Bundesamts für Zivilluftfahrt (BAZL) oder der Experimental Aviation of Switzerland (EAS).",
        ],
      },
      {
        heading: "Haftung",
        paragraphs: [
          "Wir pflegen die Inhalte sorgfältig, übernehmen aber keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität. Für Inhalte verlinkter Websites sind deren Betreiber verantwortlich.",
        ],
      },
      {
        heading: "Urheber- und Markenrechte",
        paragraphs: [
          "Texte, Bilder, Logos und Videos sind geschützt. Die Rechte liegen bei Sling Aircraft Switzerland, bei Sling Aircraft oder bei den jeweiligen Inhabern. Eine Verwendung braucht eine schriftliche Zustimmung.",
        ],
      },
    ],
  },
  fr: {
    title: "Mentions légales",
    description: "Éditeur, contact et informations légales de Sling Aircraft Switzerland.",
    sections: [
      {
        heading: "Données techniques",
        paragraphs: [
          "Les performances, illustrations et équipements présentés sur ce site reposent sur les indications du constructeur. Ils sont fournis à titre d'information et ne constituent pas une garantie. Seuls font foi l'offre, la documentation du constructeur et le manuel de vol de l'avion concerné.",
          "Les informations sur la construction amateur en Suisse ne remplacent pas les renseignements de l'Office fédéral de l'aviation civile (OFAC) ou de l'Experimental Aviation of Switzerland (EAS).",
        ],
      },
      {
        heading: "Responsabilité",
        paragraphs: [
          "Nous rédigeons les contenus avec soin, mais ne garantissons pas leur exactitude, leur exhaustivité ni leur actualité. Les exploitants des sites liés sont responsables de leurs propres contenus.",
        ],
      },
      {
        heading: "Droits d'auteur et marques",
        paragraphs: [
          "Les textes, images, logos et vidéos sont protégés. Les droits appartiennent à Sling Aircraft Switzerland, à Sling Aircraft ou à leurs titulaires respectifs. Toute utilisation nécessite un accord écrit.",
        ],
      },
    ],
  },
  it: {
    title: "Impressum",
    description: "Titolare, contatti e note legali di Sling Aircraft Switzerland.",
    sections: [
      {
        heading: "Dati tecnici",
        paragraphs: [
          "Prestazioni, immagini ed equipaggiamenti presentati su questo sito si basano sulle indicazioni del costruttore. Hanno scopo informativo e non costituiscono una garanzia vincolante. Fanno fede l'offerta, la documentazione del costruttore e il manuale di volo del singolo aereo.",
          "Le informazioni sull'auto-costruzione in Svizzera non sostituiscono quelle dell'Ufficio federale dell'aviazione civile (UFAC) o dell'Experimental Aviation of Switzerland (EAS).",
        ],
      },
      {
        heading: "Responsabilità",
        paragraphs: [
          "Curiamo i contenuti con attenzione, ma non garantiamo che siano esatti, completi e aggiornati. Dei contenuti dei siti collegati rispondono i rispettivi gestori.",
        ],
      },
      {
        heading: "Diritti d'autore e marchi",
        paragraphs: [
          "Testi, immagini, loghi e video sono protetti. I diritti appartengono a Sling Aircraft Switzerland, a Sling Aircraft o ai rispettivi titolari. Ogni utilizzo richiede un consenso scritto.",
        ],
      },
    ],
  },
};

export const privacy: Record<Locale, LegalDocument> = {
  de: {
    title: "Datenschutzerklärung",
    description: "Welche Personendaten Sling Aircraft Switzerland auf dieser Website bearbeitet und welche Rechte du hast.",
    sections: [
      {
        heading: "Kontaktformular und E-Mail",
        paragraphs: [
          "Wenn du uns schreibst, bearbeiten wir deinen Namen, deine E-Mail-Adresse, deine Nachricht und, falls angegeben, Telefonnummer und Flugzeugmodell. Wir brauchen diese Angaben, um deine Anfrage zu beantworten und einen möglichen Vertrag vorzubereiten.",
          "Das Formular schickt die Angaben verschlüsselt als E-Mail in unser Postfach bei Hostpoint AG in der Schweiz. Die Website selbst speichert sie nicht. Wir bewahren die Nachrichten so lange auf, wie es für die Bearbeitung oder wegen gesetzlicher Pflichten nötig ist.",
        ],
      },
      {
        heading: "Hosting und Server-Protokolle",
        paragraphs: [
          "Die Website läuft bei Vercel Inc. (USA). Beim Aufruf verarbeitet Vercel technische Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp. Das ist nötig, um die Website auszuliefern und Angriffe abzuwehren.",
        ],
      },
      {
        heading: "Besucherstatistik",
        paragraphs: [
          "Mit Vercel Web Analytics messen wir zusammengefasst, welche Seiten besucht werden, aus welchem Land und mit welcher Art von Gerät. Der Dienst setzt keine Cookies. Wir erkennen damit keine einzelnen Personen.",
        ],
      },
      {
        heading: "Hintergrundvideo von YouTube",
        paragraphs: [
          "Auf der Startseite läuft ein Video von YouTube (Google Ireland Limited und Google LLC, USA) im erweiterten Datenschutzmodus. Dabei erhält Google deine IP-Adresse und technische Angaben zu deinem Browser und kann Daten in deinem Browser speichern. Das Video wird nicht geladen, wenn du auf deinem Gerät reduzierte Bewegungen oder den Datensparmodus eingeschaltet hast.",
        ],
      },
      {
        heading: "Cookies und Schriften",
        paragraphs: [
          "Wir setzen auf dieser Website keine eigenen Cookies. Die Schriften kommen von unserem eigenen Server und nicht von Google.",
        ],
      },
      {
        heading: "Links zu anderen Angeboten",
        paragraphs: [
          "Für den Konfigurator, für Instagram und für die Websites von Hersteller, Partnern und Behörden gelten die Datenschutzhinweise des jeweiligen Angebots.",
        ],
      },
      {
        heading: "Bekanntgabe ins Ausland",
        paragraphs: [
          "Vercel und Google bearbeiten Daten auch ausserhalb der Schweiz und der EU, vor allem in den USA. Grundlage sind die vertraglichen Garantien dieser Anbieter, insbesondere anerkannte Standardvertragsklauseln.",
        ],
      },
      {
        heading: "Deine Rechte",
        paragraphs: [
          "Du kannst Auskunft über deine Daten verlangen, sie berichtigen oder löschen lassen und eine Einwilligung jederzeit widerrufen. Eine E-Mail an uns genügt. Du kannst dich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.",
        ],
      },
    ],
  },
  fr: {
    title: "Déclaration de protection des données",
    description: "Quelles données personnelles Sling Aircraft Switzerland traite sur ce site et quels sont tes droits.",
    sections: [
      {
        heading: "Formulaire de contact et e-mail",
        paragraphs: [
          "Lorsque tu nous écris, nous traitons ton nom, ton adresse e-mail, ton message et, si tu les indiques, ton numéro de téléphone et le modèle d'avion. Nous avons besoin de ces données pour répondre à ta demande et préparer un éventuel contrat.",
          "Le formulaire envoie ces données par e-mail, de manière chiffrée, dans notre boîte auprès de Hostpoint AG en Suisse. Le site lui-même ne les enregistre pas. Nous conservons les messages aussi longtemps que nécessaire pour traiter la demande ou respecter nos obligations légales.",
        ],
      },
      {
        heading: "Hébergement et journaux du serveur",
        paragraphs: [
          "Le site est hébergé par Vercel Inc. (États-Unis). À chaque visite, Vercel traite des données techniques comme l'adresse IP, l'heure, la page consultée et le type de navigateur. C'est nécessaire pour afficher le site et repousser les attaques.",
        ],
      },
      {
        heading: "Statistiques de visite",
        paragraphs: [
          "Avec Vercel Web Analytics, nous mesurons de manière agrégée quelles pages sont visitées, depuis quel pays et avec quel type d'appareil. Le service n'utilise pas de cookies. Il ne nous permet pas d'identifier des personnes.",
        ],
      },
      {
        heading: "Vidéo de fond YouTube",
        paragraphs: [
          "La page d'accueil affiche une vidéo YouTube (Google Ireland Limited et Google LLC, États-Unis) en mode de confidentialité avancé. Google reçoit ainsi ton adresse IP et des données techniques sur ton navigateur et peut enregistrer des données dans celui-ci. La vidéo n'est pas chargée si tu as activé la réduction des animations ou l'économie de données sur ton appareil.",
        ],
      },
      {
        heading: "Cookies et polices",
        paragraphs: [
          "Nous n'utilisons pas de cookies propres sur ce site. Les polices proviennent de notre propre serveur et non de Google.",
        ],
      },
      {
        heading: "Liens vers d'autres services",
        paragraphs: [
          "Le configurateur, Instagram et les sites du constructeur, des partenaires et des autorités appliquent leurs propres règles de protection des données.",
        ],
      },
      {
        heading: "Communication à l'étranger",
        paragraphs: [
          "Vercel et Google traitent aussi des données hors de Suisse et de l'UE, principalement aux États-Unis. Cela repose sur les garanties contractuelles de ces fournisseurs, notamment les clauses contractuelles types reconnues.",
        ],
      },
      {
        heading: "Tes droits",
        paragraphs: [
          "Tu peux demander quelles données nous traitons, les faire corriger ou effacer et retirer ton consentement à tout moment. Un e-mail suffit. Tu peux aussi t'adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT).",
        ],
      },
    ],
  },
  it: {
    title: "Informativa sulla privacy",
    description: "Quali dati personali tratta Sling Aircraft Switzerland su questo sito e quali sono i tuoi diritti.",
    sections: [
      {
        heading: "Modulo di contatto ed e-mail",
        paragraphs: [
          "Quando ci scrivi, trattiamo il tuo nome, il tuo indirizzo e-mail, il tuo messaggio e, se indicati, il numero di telefono e il modello di aereo. Questi dati ci servono per rispondere alla tua richiesta e preparare un eventuale contratto.",
          "Il modulo invia i dati in forma cifrata per e-mail alla nostra casella presso Hostpoint AG in Svizzera. Il sito non li salva. Conserviamo i messaggi per il tempo necessario a gestire la richiesta o a rispettare gli obblighi di legge.",
        ],
      },
      {
        heading: "Hosting e registri del server",
        paragraphs: [
          "Il sito è ospitato da Vercel Inc. (USA). A ogni visita Vercel tratta dati tecnici come indirizzo IP, orario, pagina visitata e tipo di browser. È necessario per fornire il sito e difenderlo dagli attacchi.",
        ],
      },
      {
        heading: "Statistiche di visita",
        paragraphs: [
          "Con Vercel Web Analytics misuriamo in forma aggregata quali pagine vengono visitate, da quale Paese e con quale tipo di dispositivo. Il servizio non usa cookie. Non ci permette di riconoscere singole persone.",
        ],
      },
      {
        heading: "Video di sfondo di YouTube",
        paragraphs: [
          "Nella pagina iniziale c'è un video di YouTube (Google Ireland Limited e Google LLC, USA) in modalità di privacy avanzata. Google riceve così il tuo indirizzo IP e dati tecnici sul tuo browser e può salvare dati nel browser. Il video non viene caricato se sul tuo dispositivo hai attivato la riduzione delle animazioni o il risparmio dati.",
        ],
      },
      {
        heading: "Cookie e caratteri",
        paragraphs: [
          "Su questo sito non usiamo cookie propri. I caratteri provengono dal nostro server e non da Google.",
        ],
      },
      {
        heading: "Link ad altri servizi",
        paragraphs: [
          "Per il configuratore, per Instagram e per i siti del costruttore, dei partner e delle autorità valgono le rispettive informative.",
        ],
      },
      {
        heading: "Comunicazione all'estero",
        paragraphs: [
          "Vercel e Google trattano dati anche fuori dalla Svizzera e dall'UE, soprattutto negli USA. La base sono le garanzie contrattuali di questi fornitori, in particolare le clausole contrattuali tipo riconosciute.",
        ],
      },
      {
        heading: "I tuoi diritti",
        paragraphs: [
          "Puoi chiedere quali dati trattiamo, farli correggere o cancellare e revocare un consenso in ogni momento. Basta un'e-mail. Puoi anche rivolgerti all'Incaricato federale della protezione dei dati e della trasparenza (IFPDT).",
        ],
      },
    ],
  },
};
