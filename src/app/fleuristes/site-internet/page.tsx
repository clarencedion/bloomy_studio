import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Article,
  Lightning,
  MapPin,
  Palette,
  PencilSimpleLine,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

import { DuoShowcase } from "@/components/fleuristes/DuoShowcase";
import { FaqBlock } from "@/components/fleuristes/FaqBlock";
import { HeroActions } from "@/components/fleuristes/HeroActions";
import { PhoneShot } from "@/components/fleuristes/PhoneShot";
import { articleLink } from "@/components/fleuristes/reading";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import type { FaqItem } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { deliveredFloristSites, getShowcaseSite, siteHost, type ShowcaseSite, type ShowcaseSlug } from "@/lib/portfolio";
import { serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Création de site internet pour fleuriste, sur mesure",
  description:
    `Votre site de fleuriste dessiné sur mesure par une agence qui connaît le métier : ${deliveredFloristSites.length} sites livrés, en vitrine ou avec vente en ligne et livraison locale.`,
  path: "/fleuristes/site-internet",
});

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: "Fleuristes", path: "/fleuristes" },
  { name: "Site internet", path: "/fleuristes/site-internet" },
];

const deliverables: { icon: Icon; title: string; body: ReactNode }[] = [
  {
    icon: Palette,
    title: "Une identité qui vous ressemble",
    body: "Couleurs, typographies et ton choisis à partir de votre boutique réelle, pas d'un thème acheté. Deux fleuristes clients n'auront jamais le même site.",
  },
  {
    icon: Article,
    title: "Des pages services qui travaillent",
    body: "Mariage, deuil, entreprises, ateliers\u00a0: chaque prestation a sa page dédiée, avec le bon vocabulaire et le bon appel à l'action. C'est aussi le premier levier de visibilité locale.",
  },
  {
    icon: PencilSimpleLine,
    title: "Des contenus que vous maîtrisez",
    body: "Horaires, photos, fermetures, prix, actualités\u00a0: vous modifiez tout vous-même, sans nous attendre ni payer de ticket. Formation incluse à la livraison.",
  },
  {
    icon: Lightning,
    title: "Une base technique rapide et saine",
    body: "Chargement rapide, images optimisées, structure comprise par Google, sécurité et sauvegardes. L'invisible qui fait la différence durable\u00a0: un visiteur qui attend ne devient jamais un client.",
  },
  {
    icon: MapPin,
    title: "La connexion à votre fiche Google",
    body: (
      <>
        Site et fiche Google Business Profile racontent la même chose&nbsp;: mêmes
        horaires, mêmes services, même adresse. Cette cohérence est un fondement
        du référencement local, détaillé sur{" "}
        <Link href="/fleuristes/seo-local">notre page dédiée</Link>.
      </>
    ),
  },
];

/** Les trois téléphones de la section mobile, du plus bas au plus haut. */
const mobileSlugs = ["monloup", "fleurs-ditalie", "maison-mana"] as const satisfies readonly ShowcaseSlug[];
const mobileSites = mobileSlugs
  .map((slug) => getShowcaseSite(slug))
  .filter((s): s is ShowcaseSite => Boolean(s));
/* Décalage vertical de chaque téléphone : celui du milieu monte plus haut. */
const phoneDrops = ["-mb-[30%] mt-[14%]", "-mb-[14%]", "-mb-[30%] mt-[22%]"];

const steps = [
  {
    week: "Semaine 1",
    title: "Cadrage",
    body: "Visite (ou visio) de votre boutique, revue de vos services et de votre clientèle, collecte des contenus existants. Vous validez l'architecture des pages avant qu'une seule ligne de design ne soit dessinée.",
  },
  {
    week: "Semaine 2",
    title: "Direction visuelle",
    body: "Deux pistes d'identité, appliquées à votre page d'accueil réelle plutôt qu'à une maquette abstraite. Vous choisissez, nous affinons jusqu'à ce que ça vous ressemble vraiment.",
  },
  {
    week: "Semaine 3",
    title: "Construction",
    body: "Toutes les pages sont montées avec vos contenus réels, pas du texte de remplissage. Vous suivez l'avancement sur un lien privé, à votre rythme.",
  },
  {
    week: "Semaine 4",
    title: "Lancement",
    body: "Tests mobiles, connexion de la fiche Google, mise en ligne, formation d'une heure sur votre propre contenu. Le site est à vous, avec ses accès.",
  },
];

/** Ce qui change un devis : des causes, jamais un montant (aucun prix public à ce jour). */
const priceFactors = [
  {
    title: "Le nombre de pages",
    body: "Mariage, deuil, entreprises, ateliers\u00a0: chaque service qui doit être trouvé sur Google mérite sa page. Trois services ou huit, ce n'est pas le même travail.",
  },
  {
    title: "La vente en ligne",
    body: "Catalogue, créneaux de retrait, zones de livraison, paiement\u00a0: c'est la plus grosse différence entre deux devis. Elle peut aussi venir dans un second temps, sur la même base.",
  },
  {
    title: "Vos photos et vos textes",
    body: "Si vous les avez, nous les mettons en valeur. Sinon, nous vous montrons comment photographier vos bouquets au téléphone, ou nous préparons une séance photo.",
  },
  {
    title: "Le site que vous avez déjà",
    body: "Le remplacer demande de rediriger les adresses que Google et vos clients connaissent. C'est du travail discret, et c'est ce qui protège votre visibilité.",
  },
];

const routes = [
  {
    href: "/fleuristes/e-commerce",
    title: "Vendre en ligne dès le lancement",
    body: "Catalogue, click-and-collect et livraison locale sur la même base\u00a0: notre offre e-commerce est le point de départ le plus direct.",
    label: "E-commerce pour fleuriste",
    tone: "bg-blush",
  },
  {
    href: "/sites-internet",
    title: "Vous tenez un autre commerce",
    body: "La même exigence, appliquée à votre métier\u00a0: sites vitrines et boutiques en ligne pour artisans, salons et commerces de proximité.",
    label: "Sites internet, tous métiers",
    tone: "border border-line bg-white",
  },
];

const faq: FaqItem[] = [
  {
    question: "Site sur mesure ou modèle tout fait, que choisir\u00a0?",
    answer: (
      <p>
        Un modèle tout fait est une façon honnête de démarrer&nbsp;: il se met en
        ligne vite et coûte peu. Il montre ses limites quand votre boutique a
        une identité à défendre, quand vos services méritent chacun leur page,
        ou quand le site doit vous amener des commandes. C&apos;est là que le
        sur-mesure prend son sens&nbsp;: rien n&apos;est à contourner, tout part de
        votre façon de travailler.
      </p>
    ),
  },
  {
    question: "Le site m'appartient-il vraiment\u00a0?",
    answer: (
      <p>
        Oui&nbsp;: nom de domaine à votre nom, contenus et photos à vous, code et
        hébergement transférables. Si nous cessons de travailler ensemble, vous
        partez avec votre site. C&apos;est écrit dans nos devis.
      </p>
    ),
  },
  {
    question: "Et si je veux vendre en ligne plus tard\u00a0?",
    answer: (
      <p>
        Le site vitrine est construit sur la même base que{" "}
        <Link href="/fleuristes/e-commerce">notre offre e-commerce</Link>&nbsp;:
        ajouter le catalogue, le click-and-collect et le paiement se fait sans
        refonte. Beaucoup de nos échanges commencent par un site vitrine et
        grandissent ensuite.
      </p>
    ),
  },
  {
    question: "J'ai déjà un site, qu'est-ce qui se passe pour Google\u00a0?",
    answer: (
      <p>
        Les pages qui ont de la valeur (celles que Google connaît déjà, celles
        que vos clients ont mises en favori) sont redirigées vers leur
        nouvelle adresse plutôt que supprimées. C&apos;est ce qui évite de
        perdre en une nuit une visibilité construite pendant des années.
      </p>
    ),
  },
  {
    question: "Travaillez-vous avec des fleuristes partout en France\u00a0?",
    answer: (
      <p>
        Oui. Le studio est à Nantes, et les fleuristes dont nous avons fait le
        site sont à Paris, à Roanne, à Avranches ou au Cap Corse. Le cadrage se
        fait dans votre boutique ou en visio, et vous suivez la suite sur un
        lien privé.
      </p>
    ),
  },
];

export default function SiteInternetPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Création de site internet pour fleuriste",
          description:
            "Conception de sites sur mesure pour fleuristes : identité visuelle, pages services, mobile premium, SEO de base et autonomie de mise à jour.",
          path: "/fleuristes/site-internet",
          serviceType: "Création de site internet",
          audience: "Fleuristes indépendants",
        })}
      />

      <PageHero
        crumbs={crumbs}
        eyebrow="Fleuristes · Site internet"
        title={
          <>
            Création de site internet{" "}
            <span className="text-bloom-ink">pour fleuriste</span>
          </>
        }
        lede="Pas vos photos posées dans un modèle&nbsp;: un site dessiné à partir de votre boutique, qui raconte votre maison et guide vers la commande. En ligne en quatre semaines environ, sur devis."
        aside={<DuoShowcase slug="maison-hortense" eager />}
      >
        <HeroActions placement="site_internet_hero" />
      </PageHero>

      {/* La preuve d'abord : le registre des sites livrés, chacun à son nom de
          domaine. Desktop : une ligne par boutique. Mobile : deux lignes. */}
      <section className="pb-4 pt-16 sm:pt-24">
        <Container width="wide">
          <div className="max-w-3xl">
            <h2 className="text-display-lg">
              {deliveredFloristSites.length}&nbsp;sites de fleuristes à ouvrir dès maintenant
            </h2>
            <p className="lede mt-5">
              Du Cap Corse à la presqu&apos;île guérandaise, chaque boutique a son
              nom de domaine, ses couleurs et sa façon de vendre. C&apos;est la
              meilleure façon de nous juger.
            </p>
          </div>
          <ul className="mt-10 border-t border-line-strong sm:mt-14">
            {deliveredFloristSites.map((site) => (
              <li key={site.slug} className="border-b border-line">
                <a
                  href={site.liveUrl}
                  target="_blank"
                  rel="noopener"
                  className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.1fr)] md:items-baseline"
                >
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-display-sm transition-colors group-hover:text-bloom-ink">{site.name}</span>
                    <span className="text-[0.95rem] text-forest-faint">{site.city}</span>
                  </span>
                  <span className="hidden text-[0.95rem] text-forest-soft md:block">{site.focus}</span>
                  <span className="inline-flex items-center gap-1 text-[0.95rem] font-semibold text-bloom-ink md:justify-self-end">
                    {siteHost(site)}
                    <ArrowUpRight aria-hidden="true" weight="bold" className="arrow-nudge-up size-3.5" />
                    <span className="sr-only"> (nouvel onglet)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Ce que vous recevez : le propos reste collé à gauche pendant que
          la liste défile à droite. Mobile : propos puis liste. */}
      <section className="py-20 sm:py-28">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <h2 className="text-display-lg">Ce que vous recevez, sans superflu</h2>
                <p className="lede mt-6">
                  Chaque élément répond à un problème observé chez de vrais
                  fleuristes, pas à une case de plaquette commerciale.
                </p>
                <p className="mt-5 max-w-md leading-relaxed text-forest-soft">
                  Votre boutique physique est votre meilleur argument&nbsp;:
                  lumière, odeurs, compositions du jour. Le site a un seul
                  travail. Prolonger cette impression chez quelqu&apos;un qui
                  ne vous connaît pas encore, puis l&apos;amener à pousser
                  votre porte ou à commander.
                </p>
              </div>
            </div>
            <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
              {deliverables.map(({ icon: ItemIcon, title, body }, i) => (
                <li key={title} className="border-b border-line">
                  <Reveal delay={Math.min(i, 2) * 80}>
                    <div className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 py-8 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-x-7">
                      <span className="grid size-11 place-items-center rounded-full bg-mint text-forest sm:size-13">
                        <ItemIcon aria-hidden="true" className="size-5 sm:size-6" />
                      </span>
                      <div>
                        <h3 className="text-display-sm">{title}</h3>
                        <p className="prose-links mt-2.5 max-w-[58ch] leading-relaxed text-forest-soft">
                          {body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Le mobile, montré : trois téléphones qui montent du bord bas d'un
          panneau rose. Mobile : texte puis téléphones, à la même échelle
          relative. */}
      <section className="py-4 sm:py-8">
        <Container width="wide">
          <div className="leaf-lg overflow-hidden bg-blush">
            <div className="grid lg:grid-cols-12 lg:items-center">
              <div className="px-6 pt-12 sm:px-12 sm:pt-16 lg:col-span-5 lg:py-20 lg:pr-4">
                <h2 className="text-display-lg">Pensé d&apos;abord pour le téléphone</h2>
                <p className="lede mt-6">
                  L&apos;essentiel de vos visiteurs arrive du téléphone,
                  souvent depuis votre fiche Google. Horaires, itinéraire,
                  appel, commande&nbsp;: tout est accessible en deux gestes.
                </p>
              </div>
              <div className="mt-12 flex items-start justify-center gap-[4%] px-[6%] lg:col-span-7 lg:mt-0 lg:self-stretch lg:px-[5%] lg:pt-16">
                {mobileSites.map((site, i) => (
                  <div key={site.slug} className={`w-[30%] max-w-[13.5rem] ${phoneDrops[i]}`}>
                    <PhoneShot site={site} sizes="(min-width: 1024px) 13.5rem, 30vw" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="caption mt-4 px-1">
            Versions mobiles de{" "}
            {mobileSites.map((s, i) => (
              <span key={s.slug}>
                {s.name} ({s.city})
                {i < mobileSites.length - 2 ? ", " : i === mobileSites.length - 2 ? " et " : ""}
              </span>
            ))}
            , telles qu&apos;elles s&apos;affichent en ligne aujourd&apos;hui.
          </p>
        </Container>
      </section>

      {/* Quatre semaines : une vraie séquence, donc numérotée.
          Desktop : quatre colonnes sous un filet. Mobile : fil vertical. */}
      <section className="py-20 sm:py-28">
        <Container width="wide">
          <h2 className="text-display-lg max-w-3xl">
            Quatre semaines, quatre jalons validés ensemble
          </h2>
          <ol className="mt-12 grid gap-0 border-l-2 border-line-strong pl-6 sm:mt-16 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:pl-0">
            {steps.map((s, i) => (
              <li key={s.week} className="relative pb-10 last:pb-0 lg:border-t-2 lg:border-forest lg:pb-0 lg:pt-7">
                <Reveal delay={Math.min(i, 2) * 80}>
                  <p className="step-num">{s.week}</p>
                  <h3 className="text-display-md mt-3">{s.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-forest-soft">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="prose-links mt-12 text-[0.95rem] text-forest-soft">
            La version détaillée de ce processus&nbsp;:{" "}
            <Link href="/methode">notre méthode</Link>.
          </p>
        </Container>
      </section>

      {/* Le prix, expliqué par ses causes. Desktop : deux colonnes de deux sur
          un panneau vert pâle. Mobile : une colonne. */}
      <section className="pb-20 sm:pb-28">
        <Container width="wide">
          <div className="leaf-lg bg-mint px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div className="max-w-3xl">
              <h2 className="text-display-lg">Ce qui fait le prix d&apos;un site de fleuriste</h2>
              <p className="lede mt-5">
                Nous travaillons sur devis, parce qu&apos;un site de cinq pages et
                une boutique en ligne avec livraison ne demandent pas le même
                travail. Quatre choses font la différence.
              </p>
            </div>
            <dl className="mt-10 grid gap-x-12 sm:mt-12 md:grid-cols-2">
              {priceFactors.map((f) => (
                <div key={f.title} className="border-t border-line-strong py-6">
                  <dt className="text-display-sm">{f.title}</dt>
                  <dd className="mt-2 max-w-[58ch] leading-relaxed text-forest-soft">{f.body}</dd>
                </div>
              ))}
            </dl>
            <p className="prose-links mt-4 max-w-3xl leading-relaxed text-forest-soft">
              Restent ensuite le nom de domaine et l&apos;hébergement, chaque année,
              et <Link href="/fleuristes/maintenance">la maintenance</Link>{" "}si vous
              nous la confiez. Le devis liste précisément ce qui est inclus&nbsp;:
              voir <Link href="/services">le détail des offres</Link>.
            </p>
          </div>
        </Container>
      </section>

      {/* Bifurcation : la vitrine d'abord, ou la boutique tout de suite ;
          fleuriste, ou autre métier. Deux panneaux-liens côte à côte en
          tablette et desktop, empilés en mobile. */}
      <section className="pb-8 sm:pb-12">
        <Container width="wide">
          <div className="max-w-3xl">
            <h2 className="text-display-lg">La vitrine d&apos;abord, la vente en ligne ensuite</h2>
            <p className="lede mt-6">
              Ce site convient aux boutiques qui vendent déjà bien au comptoir
              et veulent enfin une présence en ligne à leur hauteur. La vente
              en ligne vient ensuite, si le besoin se confirme.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
            {routes.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className={`leaf group flex flex-col justify-between gap-10 p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${r.tone}`}
              >
                <span>
                  <span className="block text-display-md transition-colors group-hover:text-bloom-ink">
                    {r.title}
                  </span>
                  <span className="mt-3 block max-w-md leading-relaxed text-forest-soft">{r.body}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-bloom-ink">
                  {r.label}
                  <ArrowRight aria-hidden="true" weight="bold" className="arrow-nudge size-4" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FaqBlock
        title="Avant de vous décider"
        items={faq}
        reading={[articleLink("site-internet-fleuriste-checklist")]}
      />

      <CtaBand
        intent="audit"
        placement="site_internet_footer"
        title="Montrez-nous votre vitrine actuelle."
        lede="Ou dites-nous qu'elle n'existe pas encore. Le diagnostic gratuit vous dit ce qui mérite d'être gardé, corrigé ou reconstruit, sans jargon ni engagement."
      />
    </>
  );
}
