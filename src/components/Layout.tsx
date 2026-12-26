import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Casa Interior Studio"
          cta={{
            text: "Visit Display Center",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Casa Interior Studio"
          phone="+91 84011 11277"
          email="info@casainteriorstudio.com"
          address={[
            "A 422, Money Plant High Street, S G Highway",
            "Jagatpur Rd, Gota, Ahmedabad, Gujarat 382470"
          ]}
          columns={[
            {
              title: "Design Studio",
              links: [
                {
                  text: "Turnkey Solutions",
                  href: "#services"
                },
                {
                  text: "Project Gallery",
                  href: "#gallery"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Display Center",
              links: [
                {
                  text: "Mon–Sat: 10:00 AM – 7:00 PM",
                  href: "#contact-plum-form"
                },
                {
                  text: "Sun: 10:00 AM – 4:00 PM",
                  href: "#contact-plum-form"
                },
                {
                  text: "Book Display Walkthrough",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "https://instagram.com/casa_interior_studio"
                },
                {
                  text: "WhatsApp Consultation",
                  href: "https://wa.me/918401111277"
                },
                {
                  text: "FAQs",
                  href: "#faq-plus-accordion"
                }
              ]
            }
          ]}
          legal="© 2026 Casa Interior Studio. All rights reserved."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
