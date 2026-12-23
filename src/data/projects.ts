import type { Language } from "@/lib/i18n";

export type { Language };
export type Localized = Record<Language, string>;

export type ProjectKind = "concept" | "client" | "experiment";

export interface FeaturedProject {
    slug: string;
    title: string;
    kind: ProjectKind;
    year: string;
    stack: string[];
    cover: string;
    /** Base path of a muted loop: <video>.mp4, <video>.webm (cover is its first frame) */
    video?: string;
    gallery: string[];
    links: { live?: string; source?: string };
    tagline: Localized;
    role: Localized;
    overview: Localized;
    highlights: { title: Localized; body: Localized }[];
    /** The hardest problem, told plainly */
    challenge?: Challenge;
}

export interface Challenge {
    title: Localized;
    paragraphs: Localized[];
    /** A short excerpt, simplified from the project's source */
    code?: { snippet: string; caption: Localized };
    /** What is still unfinished, or what I would do differently */
    next?: Localized;
}

export interface LabProject {
    title: string;
    /** What it is, in a word or two */
    label: Localized;
    stack: string[];
    image: string;
    video?: string;
    link: string;
    description: Localized;
}

export const featuredProjects: FeaturedProject[] = [
    {
        slug: "leau-qui-dort",
        title: "L'eau qui dort",
        kind: "experiment",
        year: "2026",
        stack: ["JavaScript", "Three.js", "GLSL", "Python", "Web Audio"],
        cover: "/work/video/leau-qui-dort-poster.webp",
        video: "/work/video/leau-qui-dort",
        gallery: [],
        links: { live: "https://leau-qui-dort.vercel.app/" },
        tagline: {
            en: "A giant of liquid metal sleeps in still water. Each red drop on his body is a way into one of his dreams.",
            fr: "Un géant de métal liquide dort dans une eau immobile. Chaque goutte rouge sur son corps mène à un de ses rêves.",
        },
        role: {
            en: "Concept, art direction & development, built with Claude",
            fr: "Concept, direction artistique & développement, réalisé avec Claude",
        },
        overview: {
            en: "The French proverb says to beware of still water. Here the water has a body. You stand at the end of a jetty, tiny, looking up at a sleeping giant, and you go into his dreams one by one: a porcelain palace full of angels, a garden made of flesh with a beating heart, a cathedral that is built and falls to ruin as you scroll. In each one, something you do has consequences, and he remembers it. What you change in one dream comes back in the others, and decides how all of this ends.",
            fr: "On dit de se méfier de l'eau qui dort. Ici, elle a un corps. On est tout petit au bout d'une jetée, devant un géant endormi, et on entre dans ses rêves un par un : un palais de porcelaine rempli d'anges, un jardin de chair au cœur battant, une cathédrale qui se construit et tombe en ruine au fil du scroll. Dans chacun, un geste a des conséquences, et il s'en souvient. Ce qu'on change dans un rêve revient dans les autres, et décide de la fin.",
        },
        challenge: {
            title: { en: "Making giants move like bodies", fr: "Faire bouger des géants comme des corps" },
            paragraphs: [
                {
                    en: "For a long time the characters were beautiful until they moved. Each pose was sculpted, and the site blended from one to the next. Everything started and stopped together, hands included, so an angel offering you something looked like a machine changing state. The bigger the character, the more it showed.",
                    fr: "Pendant longtemps, les personnages étaient beaux tant qu'ils ne bougeaient pas. Chaque pose était sculptée, et le site passait de l'une à l'autre en fondu. Tout partait et s'arrêtait en même temps, mains comprises, si bien qu'un ange qui nous tend la main ressemblait à une machine qui change d'état. Et plus le personnage était grand, plus ça se voyait.",
                },
                {
                    en: "So they were given skeletons, and a rule: a gesture starts in the back, goes through the shoulder, and reaches the fingers last. In the cathedral, each joint of the Guardian is a spring with its own speed, slow for the back and quicker towards the hand, so nothing ever stops dead. The rest was a lot of looking: an elbow leaving its shoulder, a hand turning the wrong way, a child holding out the wrong arm. No test catches that. You have to watch the scene and feel that something is off.",
                    fr: "Ils ont donc reçu un squelette, et une règle : un geste part du dos, passe par l'épaule et arrive aux doigts en dernier. Dans la cathédrale, chaque articulation du Gardien est un ressort avec sa propre vitesse, lente pour le dos, plus vive vers la main, et plus rien ne s'arrête net. Le reste, c'était surtout regarder : un coude qui quitte son épaule, une main qui tourne dans le mauvais sens, un enfant qui tend le mauvais bras. Aucun test n'attrape ça. Il faut regarder la scène et sentir que quelque chose cloche.",
                },
            ],
            code: {
                caption: { en: "Simplified from the source of the Guardian.", fr: "Simplifié depuis le code du Gardien." },
                snippet: `// back, shoulder, elbow, wrist, palm, fingers:
// the further from the spine, the quicker the spring answers
const SPEED = [2.3, 2.7, 3.2, 3.9, 4.8, 5.6];
const DAMPING = 0.82; // just under 1: a hint of follow-through

joints.forEach((joint, i) => {
  const w = SPEED[i];
  joint.velocity += ((target[i] - joint.angle) * w * w
                   - 2 * DAMPING * w * joint.velocity) * dt;
  joint.angle += joint.velocity * dt;
});`,
            },
            next: {
                en: "It is heavy for a web page: about 12 MB of sculptures before you can go in, half that once compressed. Packing them better is what I would do next, along with an English version.",
                fr: "Pour une page web, c'est lourd : environ 12 Mo de sculptures avant de pouvoir entrer, la moitié une fois compressées. Mieux les ranger serait la prochaine étape, avec une version anglaise.",
            },
        },
        highlights: [
            {
                title: { en: "Three dreams that affect each other", fr: "Trois rêves qui se répondent" },
                body: {
                    en: "Each dream can end well or badly, and he keeps it in memory. Scare the heart in the garden, and the palace you knew is no longer the same place. The visit is saved in your browser, so he recognises you when you come back.",
                    fr: "Chaque rêve peut bien ou mal finir, et il le garde en mémoire. Effrayer le cœur du jardin, et le palais qu'on connaissait n'est plus le même endroit. La visite est gardée dans le navigateur : quand on revient, il nous reconnaît.",
                },
            },
            {
                title: { en: "Sculpted by code", fr: "Sculpté par le code" },
                body: {
                    en: "The people start from an open human body, then Python scripts resculpt it into a giant, angels and visitors, skeletons included. The beasts, the wings and the cathedral, stone by stone, come out of scripts too. The liquid metal, the water and the sky are shaders written for the site.",
                    fr: "Les personnages partent d'un corps humain libre de droits, que des scripts Python resculptent en géant, en anges et en visiteurs, squelette compris. Les bêtes, les ailes et la cathédrale, pierre par pierre, sortent aussi de scripts. Le métal liquide, l'eau et le ciel sont des shaders écrits pour le site.",
                },
            },
            {
                title: { en: "Real instruments", fr: "De vrais instruments" },
                body: {
                    en: "The music is built from recordings of real strings, harp, organ and gongs, in the public domain. Each place has its own score, which follows what you do, and the page lowers its own resolution when a device struggles, so it stays smooth on a phone.",
                    fr: "La musique est montée à partir d'enregistrements de vraies cordes, d'une harpe, d'un orgue et de gongs, dans le domaine public. Chaque lieu a la sienne, qui suit ce qu'on fait. Et si un appareil peine, la page baisse d'elle-même sa résolution pour rester fluide, même sur téléphone.",
                },
            },
        ],
    },
    {
        slug: "aetherius",
        title: "Aetherius",
        kind: "concept",
        year: "2026",
        stack: ["React", "TypeScript", "Three.js", "GSAP", "Lenis"],
        cover: "/work/video/aetherius-poster.webp",
        video: "/work/video/aetherius",
        gallery: [],
        links: { live: "https://aetherius-exp.vercel.app/", source: "https://github.com/mathisr23/aetherius" },
        tagline: {
            en: "A monochrome, scroll-driven showreel for a fictional immersive production house.",
            fr: "Un showreel monochrome piloté au scroll pour une maison de production immersive fictive.",
        },
        role: {
            en: "Concept, design & development",
            fr: "Concept, design & développement",
        },
        overview: {
            en: "Inspired by the ink-silhouette edits that circulate on TikTok, Aetherius is a single continuous shot: one camera travels a corridor of fog, and every section of the site is a station along the way. Scroll drives the camera, a collision sequence and a tracking shot through the studio's disciplines, with a soundtrack and a voiceover for each chapter.",
            fr: "Inspiré des edits en silhouettes à l'encre qui circulent sur TikTok, Aetherius est un plan-séquence : une caméra traverse un couloir de brume, et chaque section du site est une station sur le trajet. Le scroll pilote la caméra, une séquence de collision et un travelling à travers les disciplines du studio, avec une bande-son et une voix off pour chaque chapitre.",
        },
        challenge: {
            title: { en: "Keeping camera, content and voice in sync", fr: "Synchroniser caméra, contenu et voix" },
            paragraphs: [
                {
                    en: "The hardest part was alignment. The camera moves with the scroll, the text lives in the page, and a narrator names each section as you enter it. Early on they drifted apart: the camera arrived before the text, or the voice started while you were still scrolling past.",
                    fr: "Le plus dur, c'était l'alignement. La caméra avance avec le scroll, le texte vit dans la page, et une voix annonce chaque section quand on y entre. Au début, tout se décalait : la caméra arrivait avant le texte, ou la voix partait alors qu'on était encore en train de défiler.",
                },
                {
                    en: "The fix was to stop driving the camera by scroll percentage. Each section declares a station on the camera path; the page measures where those sections actually sit and maps the scroll between them, so the camera follows the layout instead of guessing it. Some sections hold the camera still while you read, and everything is measured again once the fonts load and on resize. The narrator waits until you have settled in a section before speaking, and the music steps back while she does.",
                    fr: "La solution : arrêter de piloter la caméra au pourcentage de scroll. Chaque section déclare une station sur le trajet de la caméra ; la page mesure où ces sections se trouvent réellement et répartit le scroll entre elles, si bien que la caméra suit la mise en page au lieu de la deviner. Certaines sections figent la caméra le temps de la lecture, et tout est remesuré au chargement des polices et au redimensionnement. La voix attend que l'on soit posé dans une section pour parler, et la musique s'efface pendant ce temps.",
                },
            ],
            code: {
                caption: { en: "Simplified from the Aetherius source.", fr: "Simplifié depuis le code d'Aetherius." },
                snippet: `// Each section is a station on the camera path.
// Measure where it really is, then map the scroll between stations.
const anchors = sections.flatMap((el) => {
  const top = el.getBoundingClientRect().top + scrollY;
  const station = Number(el.dataset.station);
  const span = Math.max(0, el.offsetHeight - innerHeight);
  return el.dataset.anchor === "hold"
    ? [{ y: top, station }, { y: top + span, station }] // camera holds while you read
    : [{ y: top + span / 2, station }];
});

// The narrator speaks once you have settled, never while flying past.
const id = setTimeout(() => sound.say(VOICE[chapter]), 650);`,
            },
            next: {
                en: "The 3D is not where I want it yet, and I'm still working on it.",
                fr: "La 3D n'est pas encore là où je la veux, et je continue de la travailler.",
            },
        },
        highlights: [
            {
                title: { en: "One camera, one corridor", fr: "Une caméra, un couloir" },
                body: {
                    en: "The whole site is a single Three.js scene. GSAP ScrollTrigger and Lenis map scroll position to the camera path, so navigation feels like a film rather than a page.",
                    fr: "Tout le site est une seule scène Three.js. GSAP ScrollTrigger et Lenis relient le scroll au trajet de la caméra : la navigation ressemble à un film plutôt qu'à une page.",
                },
            },
            {
                title: { en: "Procedural figures", fr: "Silhouettes procédurales" },
                body: {
                    en: "No imported models. Every body is built in code from lofted elliptical rings, articulated, then baked into crowds.",
                    fr: "Aucun modèle importé. Chaque corps est construit en code à partir d'anneaux elliptiques extrudés, articulé, puis dupliqué en foules.",
                },
            },
            {
                title: { en: "The depth-map look", fr: "L'esthétique depth-map" },
                body: {
                    en: "Linear depth fog on ink silhouettes, volumetric light, fog sheets, dust and film grain. Kinetic headlines slice apart around a sword cursor that slashes on click.",
                    fr: "Brouillard de profondeur sur des silhouettes à l'encre, lumière volumétrique, nappes de brume, poussière et grain. Des titres cinétiques se fendent autour d'un curseur-épée qui tranche au clic.",
                },
            },
        ],
    },
    {
        slug: "nocturne",
        title: "Nocturne",
        kind: "concept",
        year: "2026",
        stack: ["Vite", "Three.js", "Lenis"],
        cover: "/work/video/nocturne-poster.webp",
        video: "/work/video/nocturne",
        gallery: [],
        links: { live: "https://nocturne-landing-teal.vercel.app/" },
        tagline: {
            en: "Landing page concept for a fictional edge-compute platform: liquid infrastructure, taken literally.",
            fr: "Concept de landing page pour une plateforme d'edge computing fictive : l'infrastructure liquide, au sens propre.",
        },
        role: {
            en: "Concept, design & development",
            fr: "Concept, design & développement",
        },
        overview: {
            en: "Nocturne was an excuse to try something new: take a brand promise, \"compute that takes the shape of your workload\", and turn it into an object. A chrome form morphs and drifts through the page as you scroll, carrying the story from hero to pricing.",
            fr: "Nocturne était un prétexte pour essayer quelque chose de nouveau : prendre une promesse de marque, « du compute qui prend la forme de votre charge », et en faire un objet. Une forme chromée se déforme et voyage à travers la page au fil du scroll, du hero jusqu'aux tarifs.",
        },
        challenge: {
            title: { en: "Heavy images on a scroll-driven page", fr: "Des images lourdes sur une page pilotée au scroll" },
            paragraphs: [
                {
                    en: "Nocturne was me trying something new, and most of it went smoothly. The one recurring problem was weight: the large images were heavy, and sometimes didn't appear in time while scrolling, leaving a gap where the next scene should have been.",
                    fr: "Nocturne, c'était moi qui essayais quelque chose de nouveau, et la plupart du temps tout s'est bien passé. Le seul problème récurrent, c'était le poids : les grandes images étaient lourdes, et n'apparaissaient parfois pas à temps pendant le scroll, laissant un vide là où la scène suivante aurait dû être.",
                },
            ],
            next: {
                en: "Next time I'd treat images as part of the performance budget from day one: compressed, sized for the screen, and loaded before the scroll reaches them.",
                fr: "La prochaine fois, je traiterai les images comme une partie du budget de performance dès le premier jour : compressées, dimensionnées pour l'écran, et chargées avant que le scroll ne les atteigne.",
            },
        },
        highlights: [
            {
                title: { en: "Liquid chrome in WebGL", fr: "Du chrome liquide en WebGL" },
                body: {
                    en: "A reflective, morphing mesh rendered with Three.js that follows the scroll between sections instead of staying in the hero.",
                    fr: "Un mesh réfléchissant et déformable rendu avec Three.js, qui suit le scroll d'une section à l'autre au lieu de rester dans le hero.",
                },
            },
            {
                title: { en: "Typography as transition", fr: "La typographie comme transition" },
                body: {
                    en: "Oversized type carries the rhythm: marquee bands, outlined words, and the wordmark split across a full-bleed image.",
                    fr: "La typographie surdimensionnée donne le rythme : bandeaux défilants, mots en contour, et le logo éclaté sur une image plein cadre.",
                },
            },
            {
                title: { en: "A believable fake brand", fr: "Une fausse marque crédible" },
                body: {
                    en: "Live region counters, latency readouts and a deploy terminal make the product feel real without a single line of backend.",
                    fr: "Compteurs de régions, latences et terminal de déploiement rendent le produit crédible sans une ligne de backend.",
                },
            },
        ],
    },
    {
        slug: "museum-of-500",
        title: "Museum of 500",
        kind: "experiment",
        year: "2026",
        stack: ["Angular", "Three.js", "GSAP"],
        cover: "/work/video/museum-of-500-poster.webp",
        video: "/work/video/museum-of-500",
        gallery: [],
        links: { live: "https://museum500.vercel.app/" },
        tagline: {
            en: "An interactive museum of five software failures that became legend, from Therac-25 to CrowdStrike.",
            fr: "Un musée interactif de cinq pannes logicielles devenues légendaires, du Therac-25 à CrowdStrike.",
        },
        role: {
            en: "Concept, design & development",
            fr: "Concept, design & développement",
        },
        overview: {
            en: "Every developer has a favourite production horror story. Museum of 500 turns five of the most famous into rooms you walk through: a race condition in a radiotherapy machine, a forgotten flag that sank a trading firm, an rm -rf on the wrong server, 47 characters of regex, and an empty config file that grounded 8.5 million machines.",
            fr: "Chaque développeur a sa histoire d'horreur en production préférée. Museum of 500 transforme cinq des plus célèbres en salles à visiter : une race condition dans un appareil de radiothérapie, un flag oublié qui a coulé une firme de trading, un rm -rf sur le mauvais serveur, 47 caractères de regex, et un fichier de config vide qui a cloué 8,5 millions de machines au sol.",
        },
        highlights: [
            {
                title: { en: "Five rooms, five incidents", fr: "Cinq salles, cinq incidents" },
                body: {
                    en: "Therac-25 (1985), Knight Capital (2012), GitLab (2017), Cloudflare (2019) and CrowdStrike (2024), each told as its own exhibit.",
                    fr: "Therac-25 (1985), Knight Capital (2012), GitLab (2017), Cloudflare (2019) et CrowdStrike (2024), chacun raconté comme une exposition.",
                },
            },
            {
                title: { en: "An aesthetic of failure", fr: "Une esthétique de la panne" },
                body: {
                    en: "Editorial serif type against a terminal HUD: a live error counter, kernel-panic tickers and cursor coordinates that follow you around.",
                    fr: "Une serif éditoriale face à une interface de terminal : compteur d'erreurs en direct, bandeaux kernel panic et coordonnées qui suivent le curseur.",
                },
            },
            {
                title: { en: "Angular meets WebGL", fr: "Angular rencontre WebGL" },
                body: {
                    en: "Built with Angular, the framework I used for two years at Thales, paired with Three.js and GSAP for the 3D and the motion.",
                    fr: "Construit avec Angular, le framework que j'ai utilisé pendant deux ans chez Thales, associé à Three.js et GSAP pour la 3D et le motion.",
                },
            },
        ],
    },
    {
        slug: "atelier-lvy",
        title: "Atelier Lvy",
        kind: "client",
        year: "2026",
        stack: ["Next.js", "TypeScript", "Tailwind"],
        cover: "/work/video/atelier-lvy-poster.webp",
        video: "/work/video/atelier-lvy",
        gallery: [],
        links: { live: "https://www.atelierlvy.com/" },
        tagline: {
            en: "Website for Léa, a ceramic artist: her work, her shop, and her pottery classes.",
            fr: "Le site de Léa, artiste céramiste : ses créations, sa boutique et ses cours de poterie.",
        },
        role: {
            en: "Front-end development",
            fr: "Développement front-end",
        },
        overview: {
            en: "A real client with a real business: Léa needed a site that feels as handmade as her ceramics, and that turns visitors into students for her initiation workshops and classes.",
            fr: "Une vraie cliente avec une vraie activité : Léa avait besoin d'un site aussi artisanal que ses céramiques, qui transforme les visiteurs en élèves pour ses initiations et ses cours.",
        },
        challenge: {
            title: { en: "Building for a real client", fr: "Travailler pour une vraie cliente" },
            paragraphs: [
                {
                    en: "The challenge wasn't one technical problem, it was the back-and-forth. Every request from Léa meant a change, and every change could bring a bug that neither of us noticed, until someone trying to book a workshop ran into it.",
                    fr: "Le défi n'était pas un problème technique, c'était l'aller-retour. Chaque demande de Léa impliquait un changement, et chaque changement pouvait amener un bug que ni elle ni moi ne voyions, jusqu'à ce qu'une personne essayant de réserver un atelier tombe dessus.",
                },
            ],
            next: {
                en: "It changed what \"done\" means to me: a feature is finished when the people using the site can't break it, not when it works on my screen.",
                fr: "Ça a changé ma définition de « terminé » : une fonctionnalité est finie quand les personnes qui utilisent le site ne peuvent plus la casser, pas quand elle marche sur mon écran.",
            },
        },
        highlights: [
            {
                title: { en: "Handmade on screen", fr: "De l'artisanal à l'écran" },
                body: {
                    en: "Hand-drawn illustrations, organic colour shapes and a warm italic serif carry the identity of the studio.",
                    fr: "Illustrations dessinées à la main, formes colorées organiques et serif italique chaleureuse portent l'identité de l'atelier.",
                },
            },
            {
                title: { en: "Built around booking", fr: "Pensé pour la réservation" },
                body: {
                    en: "Shop, initiation and classes are one click from anywhere, with the workshop call to action right in the hero.",
                    fr: "Boutique, initiation et cours sont à un clic partout, avec l'appel à l'initiation directement dans le hero.",
                },
            },
            {
                title: { en: "Shipped and live", fr: "Livré et en ligne" },
                body: {
                    en: "In production on the client's own domain, built with Next.js, TypeScript and Tailwind.",
                    fr: "En production sur le domaine de la cliente, développé avec Next.js, TypeScript et Tailwind.",
                },
            },
        ],
    },
    {
        slug: "mnemosyne",
        title: "Mnemosyne",
        kind: "experiment",
        year: "2026",
        stack: ["React", "TypeScript", "Tailwind", "Web Audio"],
        cover: "/work/video/mnemosyne-poster.webp",
        gallery: [],
        links: { live: "https://mnemosyneui.vercel.app/" },
        tagline: {
            en: "A browser puzzle game that starts as an almost empty page. Forty locks, and every secret you find rebuilds a piece of the interface.",
            fr: "Un jeu d'enquête dans le navigateur qui commence par une page presque vide. Quarante serrures, et chaque secret trouvé reconstruit un morceau de l'interface.",
        },
        role: {
            en: "Concept, writing, design & development",
            fr: "Concept, écriture, design & développement",
        },
        overview: {
            en: "K., a systems architect at the Léthé Institute, built a machine that stores interfaces instead of files, then dismantled his own workstation into forty locks and disappeared. You arrive on what is left: a title, a clock and a link. The preview looks like a broken site on purpose. The game only starts once you go looking.",
            fr: "K., architecte système à l'Institut Léthé, a conçu une machine qui stocke des interfaces plutôt que des fichiers, puis a démonté son propre poste en quarante serrures avant de disparaître. On arrive sur ce qu'il en reste : un titre, une horloge et un lien. L'aperçu ressemble exprès à un site cassé. Le jeu ne commence qu'à partir du moment où l'on se met à chercher.",
        },
        challenge: {
            title: { en: "Bugs I could not find alone", fr: "Les bugs que je ne trouvais pas seul" },
            paragraphs: [
                {
                    en: "The hardest part was testing. Forty locks means forty features, each listening for something the player does, and each one has to open at the right moment and never by accident. I tested every lock myself, but I always took the path I had designed.",
                    fr: "Le plus dur, ça a été le test. Quarante serrures, c'est quarante fonctionnalités qui écoutent chacune une action du joueur, et chacune doit s'ouvrir au bon moment, jamais par accident. J'ai testé chaque serrure moi-même, mais je prenais toujours le chemin que j'avais conçu.",
                },
                {
                    en: "So I had friends play it. They thought differently, tried things in an order I had never imagined, and uncovered bugs I had never run into. Some locks opened on their own after an innocent sequence of actions; others stayed shut when the player had done exactly the right thing, just not in the way I had pictured. Each round of feedback meant a fix, then another round.",
                    fr: "Alors je l'ai fait tester à des amis. Ils réfléchissaient autrement, essayaient des choses dans un ordre que je n'avais jamais imaginé, et ont débloqué des bugs que je n'avais jamais rencontrés. Certaines serrures s'ouvraient toutes seules après une suite d'actions anodines ; d'autres restaient fermées alors que le joueur avait fait exactement ce qu'il fallait, mais pas de la façon dont je l'avais imaginé. Chaque retour donnait une correction, puis un nouveau tour de test.",
                },
            ],
            next: {
                en: "There are surely still bugs in there. But every playtest found some, and every fix came from someone who did not play the way I expected.",
                fr: "Il en reste sûrement encore. Mais chaque session de test en a fait sortir, et chaque correction est venue de quelqu'un qui ne jouait pas comme je l'avais prévu.",
            },
        },
        highlights: [
            {
                title: { en: "A page that rebuilds itself", fr: "Une page qui se reconstruit" },
                body: {
                    en: "The site starts with no visible stylesheet: Times, black on white, a blue underlined link. Each solved lock restores a layer, typography, ink, grid, motion, until the workstation is whole again.",
                    fr: "Le site démarre sans feuille de style apparente : du Times, noir sur blanc, un lien bleu souligné. Chaque serrure résolue restaure une couche, typographie, encre, trame, mouvement, jusqu'à ce que le poste soit de nouveau entier.",
                },
            },
            {
                title: { en: "The whole browser is the board", fr: "Tout le navigateur est le plateau" },
                body: {
                    en: "The locks do not stay on the page. Some react to the window, the tabs or the DevTools, so the game teaches you where to look as it goes.",
                    fr: "Les serrures ne restent pas sur la page. Certaines réagissent à la fenêtre, aux onglets ou aux DevTools, et le jeu apprend au fur et à mesure où regarder.",
                },
            },
            {
                title: { en: "Hard, but fair", fr: "Difficile, mais juste" },
                body: {
                    en: "No timer, one hint per lock that points the way without giving the answer, and everything you need is inside the game. No API, no backend: sound is synthesised with Web Audio and progress is saved in the browser.",
                    fr: "Pas de chronomètre, un seul indice par serrure qui oriente sans donner la réponse, et tout ce qu'il faut est dans le jeu. Aucune API, aucun backend : le son est synthétisé en Web Audio et la progression est sauvegardée dans le navigateur.",
                },
            },
        ],
    },
    {
        slug: "abysses",
        title: "Abysses",
        kind: "experiment",
        year: "2026",
        stack: ["Vite", "JavaScript", "Canvas 2D"],
        cover: "/work/video/abysses-poster.webp",
        video: "/work/video/abysses",
        gallery: [],
        links: { live: "https://abysses-steel.vercel.app/" },
        tagline: {
            en: "A dive from the surface to 3,000 m, drawn entirely in characters, following a dead whale to the sea floor.",
            fr: "Une plongée de la surface à 3 000 m, dessinée entièrement en caractères, à la suite d'une baleine morte jusqu'au fond.",
        },
        role: {
            en: "Concept, writing, design & development",
            fr: "Concept, écriture, design & développement",
        },
        overview: {
            en: "It started from ascii-sharks, a small open-source demo of sharks drawn in text. I wanted to see how far the idea could go. Abysses is one scroll from the surface to the abyssal floor: the scroll is the depth, the light fades zone by zone, and 24 real species live at the depth where they belong. Your cursor becomes a lamp in the dark, and every animal you point at opens its own field note. The thread running through it is a humpback whale: it dies at the surface, sinks, and once it reaches the bottom, the scroll stops measuring metres and starts measuring years.",
            fr: "Tout est parti d'ascii-sharks, une petite démo open source de requins dessinés en texte. Je voulais voir jusqu'où l'idée pouvait aller. Abysses est un seul scroll, de la surface au fond abyssal : le scroll est la profondeur, la lumière baisse zone après zone, et 24 espèces réelles vivent à la profondeur qui est la leur. Le curseur devient une lampe dans le noir, et chaque animal pointé ouvre sa fiche. Le fil rouge, c'est une baleine à bosse : elle meurt en surface, coule, et une fois posée au fond, le scroll ne compte plus des mètres mais des années.",
        },
        challenge: {
            title: { en: "Making a whale read as a whale", fr: "Qu'une baleine se lise comme une baleine" },
            paragraphs: [
                {
                    en: "In a grid where every cell holds one character, an animal is nothing but a cloud of signs. My first whale had the right outline, and still the feedback was that it looked like a big fish with a crest. The outline was not what said \"whale\". The details were: a back and a throat that are not symmetrical, the grooves under the jaw, the bumps on the head, a white pectoral fin a third of the body long, and a tail that lies flat and beats up and down instead of side to side. Once those were in, the same number of cells read as a humpback.",
                    fr: "Dans une grille où chaque case contient un caractère, un animal n'est qu'un nuage de signes. Ma première baleine avait la bonne silhouette, et pourtant le retour a été : on dirait un gros poisson avec une crête. Ce n'était pas la silhouette qui disait « baleine ». C'étaient les détails : un dos et une gorge qui ne sont pas symétriques, les sillons sous la mâchoire, les bosses sur la tête, une nageoire pectorale blanche longue d'un tiers du corps, et une queue posée à plat qui bat de haut en bas, pas de gauche à droite. Une fois ces détails en place, le même nombre de cases se lisait comme une baleine à bosse.",
                },
                {
                    en: "Movement had the same problem. When a fish reached the edge of the screen it simply flipped, and the illusion broke every time. Now each point of the spine has its own heading: the head turns first, the rotation travels down to the tail, and the body is rebuilt along that curved spine, seen slightly from above so the loop of the turn shows. The part swinging towards you gets a little lighter, the part moving away a little darker.",
                    fr: "Le mouvement posait le même problème. Quand un poisson arrivait au bord de l'écran, il se retournait d'un coup, et l'illusion cassait à chaque fois. Désormais, chaque point de la colonne vertébrale a son propre cap : la tête tourne d'abord, la rotation descend jusqu'à la queue, et le corps est reconstruit le long de cette colonne courbée, vu un peu du dessus pour que la boucle du virage se voie. La partie qui vient vers nous s'éclaircit un peu, celle qui s'éloigne s'assombrit.",
                },
            ],
            code: {
                caption: { en: "Simplified from the Abysses source.", fr: "Simplifié depuis le code d'Abysses." },
                snippet: `// A U-turn, head first: each point of the spine (a = 0 at the head,
// 1 at the tail) gets its own heading as the turn T goes from 0 to 1.
const yaw = (a) => {
  const p = clamp(T * 1.7 - clamp(a) * 0.7); // the tail starts later
  return Math.PI * smoothstep(p);
};

// Walk along the spine, then redraw the body around it.
for (let i = mid + 1; i <= N; i++) {
  const th = yaw(a0 + (i - 0.5) * da);
  X[i] = X[i - 1] - Math.cos(th) * da; // along the screen
  Z[i] = Z[i - 1] - Math.sin(th) * da; // towards you: lighter, and a bit lower
}`,
            },
            next: {
                en: "The whale got the most attention. Some of the deep-sea species are still drawn more roughly, and they are the next ones I would take back to the same level.",
                fr: "C'est la baleine qui a reçu le plus de soin. Certaines espèces des abysses sont encore dessinées plus grossièrement, et ce sont les prochaines que je remettrais au même niveau.",
            },
        },
        highlights: [
            {
                title: { en: "A real whale fall", fr: "Une vraie chute de baleine" },
                body: {
                    en: "Blue sharks bite on the way down, marine snow falls with it, and on the bottom the scroll becomes time: sleeper sharks and hagfish, then a skeleton covered in bone-eating worms, then a small reef, sixty years in a few screens.",
                    fr: "Des requins peau bleue mordent pendant la descente, la neige marine tombe avec elle, et au fond le scroll devient le temps : requins dormeurs et myxines, puis un squelette couvert de vers mangeurs d'os, puis un petit récif, soixante ans en quelques écrans.",
                },
            },
            {
                title: { en: "Ink, measured", fr: "L'encre, mesurée" },
                body: {
                    en: "The ramp of characters is not taken on faith. The page measures how much of its cell each sign really darkens, in your browser and with your font, and says so when the classic order is wrong.",
                    fr: "La gamme de caractères n'est pas prise sur parole. La page mesure la part de sa case que chaque signe noircit vraiment, dans votre navigateur et avec votre police, et le dit quand l'ordre classique est faux.",
                },
            },
            {
                title: { en: "Take one home", fr: "En emporter une" },
                body: {
                    en: "At 3,000 m, a workshop exports any creature as a self-contained HTML snippet, a canvas and one dependency-free script, or records it as a video right in the browser.",
                    fr: "À 3 000 m, un atelier exporte n'importe quelle créature en bloc HTML autonome, un canvas et un script sans dépendance, ou l'enregistre en vidéo directement dans le navigateur.",
                },
            },
        ],
    },
    {
        slug: "huit",
        title: "Huit",
        kind: "experiment",
        year: "2026",
        stack: ["React", "React Three Fiber", "GLSL", "Blender"],
        cover: "/work/video/huit-poster.webp",
        video: "/work/video/huit",
        gallery: [],
        links: { live: "https://tapinois.vercel.app/" },
        tagline: {
            en: "A calm hide-and-seek game in a miniature park: eight creatures hide in the scenery, and each one you find turns into pixel art.",
            fr: "Un jeu de cache-cache calme dans un parc miniature : huit créatures se cachent dans le décor, et chacune trouvée se change en pixel art.",
        },
        role: {
            en: "Concept, design, 3D & development",
            fr: "Concept, design, 3D & développement",
        },
        overview: {
            en: "Huit is made for a ten-minute break. A floating park at golden hour, with a ruin, a village, a mill and two waterfalls, and eight creatures hidden behind walls, under arches and on rooftops. Nothing waits in the middle of a path: you have to look. Click one and the camera dives towards it while the park itself breaks down into pixels, then the creature appears on black, in a single hue, and you can turn it around. A bestiary keeps track and gives a hint for the ones still missing.",
            fr: "Huit est fait pour une pause de dix minutes. Un parc flottant à l'heure dorée, avec une ruine, un village, un moulin et deux cascades, et huit créatures cachées derrière les murets, sous les arches et sur les toits. Rien n'attend au milieu d'une allée : il faut chercher. Un clic sur l'une d'elles, et la caméra plonge vers elle pendant que le parc lui-même se décompose en pixels, puis la créature apparaît sur fond noir, dans une seule teinte, et on peut la faire tourner. Un bestiaire tient le compte et donne un indice pour celles qui manquent.",
        },
        challenge: {
            title: { en: "Fast on my machine, slow elsewhere", fr: "Fluide chez moi, saccadé ailleurs" },
            paragraphs: [
                {
                    en: "On my computer the park was smooth. Then I had it tested on a more modest laptop, and it stuttered badly. I measured instead of guessing: on my graphics card a frame took 10 to 11 ms, and up to 40 ms on a high-density screen. A laptop without a dedicated GPU is several times slower than that.",
                    fr: "Sur mon ordinateur, le parc était fluide. Puis je l'ai fait tester sur un ordinateur portable plus modeste, et ça saccadait énormément. J'ai mesuré au lieu de deviner : sur ma carte graphique, une image prenait 10 à 11 ms, et jusqu'à 40 ms sur un écran haute densité. Un portable sans carte graphique dédiée est plusieurs fois plus lent que ça.",
                },
                {
                    en: "The geometry and the shadows were not the problem. The pixels were: to keep thin details from shimmering, the park was rendered at one and a half times the screen size, multisampled, then blurred for the miniature effect. Rendering at screen size instead brought a frame from about 11 ms down to 6 ms on my card. So the park now measures itself. It starts at normal resolution, steps down to 85 % and 70 % and drops the blur when frames get slow, and only goes back up to the sharpest setting if the machine holds 60 fps. A step up that cannot hold becomes the ceiling, so it never flickers between two levels.",
                    fr: "Ce n'était ni la géométrie ni les ombres. C'étaient les pixels : pour que les détails fins ne scintillent pas, le parc était rendu à une fois et demie la taille de l'écran, multiéchantillonné, puis flouté pour l'effet maquette. Rendre à la taille de l'écran faisait déjà passer une image d'environ 11 ms à 6 ms sur ma carte. Le parc se mesure donc lui-même. Il démarre en résolution normale, descend à 85 % puis 70 % et coupe le flou quand les images ralentissent, et ne remonte au réglage le plus net que si la machine tient 60 images par seconde. Une montée qui ne tient pas devient le plafond, pour ne jamais osciller entre deux niveaux.",
                },
            ],
            code: {
                caption: { en: "Simplified from the Huit source.", fr: "Simplifié depuis le code de Huit." },
                snippet: `// Every frame time goes in; the decision is taken once per second.
if (avg > 1 / 45 && tier > 0) {
  // a promotion that could not hold becomes the ceiling
  if (tier === lastPromotion) ceiling = tier - 1;
  tier--;
} else if (avg < 1 / 57 && tier < ceiling && ++steady >= 3) {
  tier++;
  lastPromotion = tier;
}

// tiers: 70 %, 85 %, 100 % + depth of field, 150 % supersampling
const scale = Math.min(TIERS[tier].scale, 2 / devicePixelRatio);`,
            },
            next: {
                en: "I could only simulate a slow graphics card on my own machine. The real test is a more modest machine.",
                fr: "Je n'ai pu simuler une carte graphique lente que sur ma propre machine. Le vrai test reste une machine plus modeste.",
            },
        },
        highlights: [
            {
                title: { en: "Eight creatures, modelled in Blender", fr: "Huit créatures modélisées dans Blender" },
                body: {
                    en: "Each creature is built by a Python script in Blender, then exported to glTF: a flame, a galaxy, wet paint, a storm, kintsugi, stained glass, clockwork and coral, each with its own pedestal and its own idle motion.",
                    fr: "Chaque créature est construite par un script Python dans Blender, puis exportée en glTF : une flamme, une galaxie, de la peinture fraîche, un orage, du kintsugi, un vitrail, une horlogerie et du corail, chacune avec son socle et sa propre animation au repos.",
                },
            },
            {
                title: { en: "The park turns into pixels", fr: "Le parc se change en pixels" },
                body: {
                    en: "The discovery is one transition: during the dive, the whole scene is rendered at a lower and lower resolution through a 4×4 Bayer dither, until it reaches the black of the inspection view.",
                    fr: "La découverte tient en une transition : pendant la plongée, toute la scène est rendue à une résolution de plus en plus basse à travers une trame de Bayer 4×4, jusqu'à rejoindre le noir de l'inspection.",
                },
            },
            {
                title: { en: "One map, one source of truth", fr: "Une carte, une seule source" },
                body: {
                    en: "Heights, river, stairs and paths come from one height field. The terrain is painted in its shader, and about 350 trees, plus bushes and flowers, are placed around what must stay readable, drawn as instanced meshes.",
                    fr: "Hauteurs, rivière, escaliers et chemins viennent d'un seul champ de hauteur. Le terrain est peint dans son shader, et environ 350 arbres, plus les buissons et les fleurs, sont placés autour de ce qui doit rester lisible, dessinés en instances.",
                },
            },
        ],
    },
    {
        slug: "aie",
        title: "AIE",
        kind: "experiment",
        year: "2026",
        stack: ["Vite", "JavaScript", "WebGL2", "GLSL", "Web Audio"],
        cover: "/work/video/aie-poster.webp",
        video: "/work/video/aie",
        gallery: [],
        links: { live: "https://aie-eye.vercel.app/" },
        tagline: {
            en: "A full-screen eye drawn in characters, which lives its own life and opens onto seven trials hidden behind its pupil.",
            fr: "Un œil plein écran dessiné en caractères, qui vit sa vie et ouvre sur sept épreuves cachées derrière sa pupille.",
        },
        role: {
            en: "Concept, writing, design & development",
            fr: "Concept, écriture, design & développement",
        },
        overview: {
            en: "AIE is a single eye that fills the whole screen: skin, lids, lashes, brow, iris, every vein of the white. It sleeps until you wake it, then blinks, looks around, dozes off, sulks when you poke its pupil and gets dizzy when you circle it with the mouse. Small lights around it each open a trial. Choose one and the eye opens wide, you dive through the pupil down to the back of the eye, and the trial happens there: reflexes, memory, colour, and real optical experiments such as finding your own blind spot. Fail, and you come back up to an eye that has turned red. Each trial you pass unlocks a new eye.",
            fr: "AIE, c'est un seul œil qui remplit tout l'écran : peau, paupières, cils, sourcil, iris, chaque veine du blanc. Il dort jusqu'à ce qu'on le réveille, puis il cligne, regarde autour de lui, s'assoupit, boude quand on touche sa pupille et a le tournis quand on tourne autour de lui avec la souris. Des petites lueurs autour de lui ouvrent chacune une épreuve. On en choisit une, l'œil s'ouvre grand, on plonge par la pupille jusqu'au fond de l'œil, et l'épreuve se joue là : réflexes, mémoire, couleur, et de vraies expériences d'optique, comme trouver sa propre tache aveugle. Si on rate, on remonte face à un œil devenu rouge. Chaque épreuve réussie débloque un nouvel œil.",
        },
        challenge: {
            title: { en: "Keeping an eye readable in characters", fr: "Qu'un œil reste lisible en caractères" },
            paragraphs: [
                {
                    en: "The eye is painted first by a shader, at four pixels per character, then turned into signs. My first version simply converted brightness into characters, and the result read as noise: the iris, the lids and the skin all became the same grey texture, and the eye only appeared from far away. Brightness was not enough to tell the parts apart.",
                    fr: "L'œil est d'abord peint par un shader, à quatre pixels par caractère, puis transformé en signes. Ma première version convertissait simplement la luminosité en caractères, et le résultat se lisait comme du bruit : l'iris, les paupières et la peau devenaient la même texture grise, et l'œil n'apparaissait que de loin. La luminosité ne suffisait pas à distinguer les parties.",
                },
                {
                    en: "So the first pass now also says what it is drawing. In the alpha channel it writes a code for each pixel: skin, lashes, brow, white, iris or pupil. The second pass reads that code and gives each part its own colour and contrast curve, so the white stays white and the iris keeps its colour. Where the image has a strong edge, the character follows its direction, a dash, a slash or a bar, so lids and lashes keep their line instead of dissolving into dots.",
                    fr: "Le premier passage dit donc aussi ce qu'il dessine. Dans le canal alpha, il écrit un code pour chaque pixel : peau, cils, sourcil, blanc, iris ou pupille. Le second passage lit ce code et donne à chaque partie sa couleur et sa courbe de contraste, si bien que le blanc reste blanc et que l'iris garde sa couleur. Là où l'image a un bord net, le caractère suit sa direction, un tiret, une barre oblique ou droite, pour que paupières et cils gardent leur trait au lieu de se dissoudre en points.",
                },
            ],
            code: {
                caption: { en: "Simplified from the AIE glyph shader.", fr: "Simplifié depuis le shader de caractères d'AIE." },
                snippet: `// The eye pass wrote what each pixel is in its alpha:
// 0 skin, .2 lashes, .4 white, .7 iris, 1 pupil.
float code = texture(uSrc, cuv).a;
if (code < 0.05)     { tint = uSkinTint;  lu = smoothstep(0.10, 0.78, L) * 0.78; }
else if (code < 0.5) { tint = bone;       lu = smoothstep(0.08, 0.86, L); }
else if (code < 0.85){ tint = irisColour; lu = smoothstep(0.02, 0.62, L); }

// On a sharp edge, pick a character that follows it: - / | \\
float a = atan(gy, gx) + 1.5708;
if (length(vec2(gx, gy)) > 0.22) k = N + mod(floor(a / 0.7854 + 0.5), 4.);`,
            },
            next: {
                en: "The eye got most of the care. The trials work and are finished, but they are simpler than the face around them, and they are what I would take further next.",
                fr: "C'est l'œil qui a reçu le plus de soin. Les épreuves fonctionnent et sont complètes, mais elles restent plus simples que le visage qui les entoure, et c'est ce que je pousserais ensuite.",
            },
        },
        highlights: [
            {
                title: { en: "Eight eyes, eight worlds", fr: "Huit yeux, huit mondes" },
                body: {
                    en: "Each trial you pass unlocks an eye that changes the whole face, lashes and brow included: a galaxy whose iris turns from Earth to Saturn, lashes that grow into flowers, a camera lens with a seven-blade iris, a solar eclipse in a daytime sky. Each one plays its own one-minute choreography when left alone.",
                    fr: "Chaque épreuve réussie débloque un œil qui change tout le visage, cils et sourcil compris : une galaxie dont l'iris passe de la Terre à Saturne, des cils qui poussent en fleurs, un objectif photo à diaphragme de sept lames, une éclipse dans un ciel de plein jour. Chacun joue sa propre chorégraphie d'une minute quand on le laisse tranquille.",
                },
            },
            {
                title: { en: "Trials behind the pupil", fr: "Des épreuves derrière la pupille" },
                body: {
                    en: "Seven trials, drawn in the same characters as the eye: catch lights before they fade, repeat where the eye looked, find your blind spot, watch an afterimage appear, spot the iris of a slightly different colour. The experiments end with a question, and the right answer is the way back.",
                    fr: "Sept épreuves, dessinées dans les mêmes caractères que l'œil : attraper des lueurs avant qu'elles s'éteignent, répéter où l'œil a regardé, trouver sa tache aveugle, voir une image rémanente apparaître, repérer l'iris d'une couleur à peine différente. Les expériences se terminent par une question, et la bonne réponse est le chemin du retour.",
                },
            },
            {
                title: { en: "It talks, and it has a mood", fr: "Il parle, et il a de l'humeur" },
                body: {
                    en: "Every fixed line the eye says is voiced in French, and the anime eye speaks Japanese with French subtitles. Each eye has its own quiet public-domain track: it fades out when the eye falls asleep, drops under the voice, and speeds up slightly as the eye gets annoyed.",
                    fr: "Chaque phrase fixe de l'œil est dite à voix haute en français, et l'œil anime parle japonais avec des sous-titres français. Chaque œil a sa propre musique discrète, du domaine public : elle s'éteint quand il s'endort, baisse sous la voix et accélère un peu quand il s'agace.",
                },
            },
        ],
    },
];

export const labProjects: LabProject[] = [
    {
        title: "RNG Reliques",
        label: { en: "Browser game", fr: "Jeu navigateur" },
        stack: ["Vite", "Three.js"],
        image: "/work/video/rng-reliques-poster.webp",
        video: "/work/video/rng-reliques",
        link: "https://rng-reliques.vercel.app/",
        description: {
            en: "A luck-based collecting game in 3D: roll dice, reveal relics across 8 rarity tiers, build an idle economy. Played by friends.",
            fr: "Un jeu de collection basé sur la chance en 3D : lancez les dés, révélez des reliques sur 8 raretés, bâtissez une économie idle. Testé par des amis.",
        },
    },
    {
        title: "Still Looking",
        label: { en: "Personal chronicle", fr: "Chronique personnelle" },
        stack: ["Next.js", "GSAP"],
        image: "/work/video/still-looking-poster.webp",
        video: "/work/video/still-looking",
        link: "https://still-looking.vercel.app/",
        description: {
            en: "My chronicle of the first-job search, a personal look at what junior developers go through today.",
            fr: "Ma chronique de la recherche d'un premier emploi, un regard personnel sur ce que vivent les développeurs juniors aujourd'hui.",
        },
    },
];

export type ReelItem =
    | { type: "featured"; project: FeaturedProject }
    | { type: "lab"; project: LabProject };

// One sequence for the whole body of work, alternating weight so the reel keeps its rhythm
const reelOrder = [
    "L'eau qui dort",
    "Aetherius",
    "Abysses",
    "RNG Reliques",
    "Huit",
    "AIE",
    "Still Looking",
    "Nocturne",
    "Museum of 500",
    "Atelier Lvy",
    "Mnemosyne",
];

export const reel: ReelItem[] = reelOrder.map((title) => {
    const featured = featuredProjects.find((p) => p.title === title);
    if (featured) return { type: "featured", project: featured };
    const lab = labProjects.find((p) => p.title === title);
    if (!lab) throw new Error(`Unknown project in reel: ${title}`);
    return { type: "lab", project: lab };
});

export function getFeaturedProject(slug: string) {
    return featuredProjects.find((p) => p.slug === slug);
}
