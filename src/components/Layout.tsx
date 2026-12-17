import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="APEX GYM"
          navItems={[
            {
              name: "Accueil",
              href: "#home"
            },
            {
              name: "Disciplines",
              href: "#services"
            },
            {
              name: "Tarifs",
              href: "#pricing-line-columns"
            },
            {
              name: "Contact",
              href: "#cta-checker-flag-1"
            }
          ]}
          cta={{
            text: "Réserver ma séance",
            href: "#cta-checker-flag-1"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="APEX GYM"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Accueil",
                  href: "#home"
                },
                {
                  text: "Disciplines",
                  href: "#services"
                },
                {
                  text: "Tarifs",
                  href: "#pricing-line-columns"
                },
                {
                  text: "Préinscription",
                  href: "#cta-checker-flag-1"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "14 rue de l'industrie, 75011 Paris",
                  href: "#"
                },
                {
                  text: "contact@apexgym.fr",
                  href: "mailto:contact@apexgym.fr"
                }
              ]
            },
            {
              title: "Accès & Horaires",
              links: [
                {
                  text: "Accès libre 7j/7 de 6h à 23h",
                  href: "#"
                },
                {
                  text: "Ouverture le mois prochain",
                  href: "#cta-checker-flag-1"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 APEX GYM. Tous droits réservés.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Mentions Légales",
              href: "#"
            },
            {
              text: "Politique de confidentialité",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
