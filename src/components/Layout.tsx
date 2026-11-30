import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="BGMI Elite"
          navItems={[
            {
              name: "Formats",
              href: "#services"
            },
            {
              name: "Features",
              href: "#model"
            },
            {
              name: "Passes",
              href: "#pricing"
            },
            {
              name: "Crew",
              href: "#team"
            }
          ]}
          primaryButton={{
            text: "Join Match",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="BGMI Elite"
          note="Premier competitive mobile eSports platform for BGMI squads. Dominate custom lobbies, earn arena recognition, and compete in professional tournaments."
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Arena Overview",
                  href: "#home"
                },
                {
                  text: "Tournament Formats",
                  href: "#services"
                },
                {
                  text: "Engine Capabilities",
                  href: "#model"
                },
                {
                  text: "Pass Tiers",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Community",
              links: [
                {
                  text: "Tournament Staff",
                  href: "#team"
                },
                {
                  text: "Player Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Squad Registration",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "support@bgmielite.gg",
                  href: "mailto:support@bgmielite.gg"
                },
                {
                  text: "+91 98765 43210",
                  href: "tel:+919876543210"
                },
                {
                  text: "Discord Arena",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 BGMI Elite. All rights reserved."
        />
      </footer>
    </div>
  );
}
