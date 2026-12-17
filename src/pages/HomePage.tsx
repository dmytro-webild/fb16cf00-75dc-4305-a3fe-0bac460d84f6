import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="DÉPASSE TES LIMITES"
          description="APEX GYM, la nouvelle référence de la musculation, du cross-training et des sports de combat au cœur de Paris."
          stats={[
            {
              value: "7j/7",
              label: "Accès libre"
            },
            {
              value: "3",
              label: "Disciplines"
            },
            {
              value: "75011",
              label: "Paris Bastille"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/boxer-punching-boxing-bag_107420-64908.jpg"
          imageAlt="man punching heavy boxing bag"
          primaryButton={{
            text: "RÉSERVER MA SÉANCE",
            href: "#cta-checker-flag-1"
          }}
          secondaryButton={{
            text: "NOS DISCIPLINES",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="NOS DISCIPLINES"
          items={[
            {
              title: "Musculation et force",
              description: "Machines dernière génération et espace poids libres complet pour sculpter ton corps.",
              meta: "Accès 7j/7",
              href: "#pricing-line-columns",
              imageSrc: "https://img.b2bpic.net/free-photo/pair-gloves-boxing-sport_23-2150367641.jpg",
              imageAlt: "Pair of gloves for boxing sport"
            },
            {
              title: "Zone de combat",
              description: "Ring professionnel, sacs de frappe, entraînement MMA et boxe tous niveaux.",
              meta: "Option Élite",
              href: "#pricing-line-columns",
              imageSrc: "https://img.b2bpic.net/free-photo/male-boxer-protective-gloves-with-punching-bag_23-2148426191.jpg",
              imageAlt: "Male boxer in protective gloves with punching bag"
            },
            {
              title: "Cross-training",
              description: "Séances haute intensité, cardio et endurance pour repousser tes limites physiques.",
              meta: "Haute intensité",
              href: "#pricing-line-columns",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-age-man-doing-fitness-workouts-home_613910-14253.jpg",
              imageAlt: "Middle age man doing fitness workouts at home."
            }
          ]}
          viewText="Voir"
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="TARIFS SIMPLES"
          ariaLabel="Grille des tarifs APEX GYM"
          items={[
            {
              name: "Essentiel",
              price: "29€",
              period: "/mois",
              description: "Accès libre à la salle et au plateau musculation et cardio 7j/7.",
              features: [
                "Accès libre 7j/7",
                "De 6h à 23h",
                "Plateau musculation complet"
              ],
              cta: {
                text: "REJOINDRÉ L'ÉQUIPE",
                href: "#cta-checker-flag-1"
              },
              featured: false
            },
            {
              name: "Élite",
              price: "49€",
              period: "/mois",
              description: "Le pack complet avec accès illimité à la zone de combat et cours.",
              features: [
                "Tout le pack Essentiel",
                "Zone de combat illimitée",
                "Accès ring et sacs de frappe",
                "Accès prioritaire"
              ],
              cta: {
                text: "CHOISIR ÉLITE",
                href: "#cta-checker-flag-1"
              },
              featured: true
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="GALERIE"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/full-length-sportswoman-performing-battle-rope-exercise_1098-18964.jpg",
              imageAlt: "Full length of sportswoman performing battle rope exercise"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-male-boxer-training_23-2148615114.jpg",
              imageAlt: "Side view of male boxer training"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/confident-female-boxer-looking-camera_23-2147752907.jpg",
              imageAlt: "Confident female boxer looking at camera"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/muay-thai-thai-boxing-fighters_654080-731.jpg",
              imageAlt: "Muay thai thai boxing fighters"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/ahlete-performs-triceps-exercises-with-cross-fit-rope-sports-lifestyle_169016-58408.jpg",
              imageAlt: "Ahlete performs triceps exercises with cross fit rope sports lifestyle"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-gym-equipment_23-2148197731.jpg",
              imageAlt: "Still life of gym equipment"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-boxing-glove_23-2150367719.jpg",
              imageAlt: "View of boxing glove"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-image-male-adult-gym_549566-32.jpg",
              imageAlt: "Side view image of male adult in gym"
            }
          ]}
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Prêt à rejoindre APEX GYM à Bastille ?"
          primaryCta={{
            text: "JE M'INSCRIS",
            href: "#pricing-line-columns"
          }}
          secondaryCta={{
            text: "NOUS CONTACTER",
            href: "mailto:contact@apexgym.fr"
          }}
        />
      </div>
    </>
  );
}
