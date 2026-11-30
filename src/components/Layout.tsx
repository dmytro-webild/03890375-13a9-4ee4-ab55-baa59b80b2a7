import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="FORGE 3D"
          navItems={[
            {
              name: "Equipment",
              href: "#services"
            },
            {
              name: "3D Specs",
              href: "#model"
            },
            {
              name: "Packages",
              href: "#pricing"
            },
            {
              name: "Engineers",
              href: "#team"
            }
          ]}
          primaryButton={{
            text: "Request Quote",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="FORGE 3D"
          note="Commercial-grade 3D engineered strength equipment, power racks, cable systems, and custom gym outfits built for elite athletic facilities and high-performance training spaces."
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "Power Stations",
                  href: "#home"
                },
                {
                  text: "Strength Line",
                  href: "#services"
                },
                {
                  text: "3D Customizer",
                  href: "#model"
                },
                {
                  text: "Commercial Packages",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Engineering Team",
                  href: "#team"
                },
                {
                  text: "Facility Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Consultation & Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "sales@forge3dgym.com",
                  href: "mailto:sales@forge3dgym.com"
                },
                {
                  text: "+1 (800) 555-FORGE",
                  href: "tel:+18005553674"
                },
                {
                  text: "3D Showroom HQ",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 FORGE 3D Gym Equipment. All rights reserved."
        />
      </footer>
    </div>
  );
}
