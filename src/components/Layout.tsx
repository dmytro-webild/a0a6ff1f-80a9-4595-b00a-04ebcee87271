import { Outlet } from "react-router-dom";
import NavbarPillMenu from "@/components/navbars/NavbarPillMenu";
import FooterJuggleWordmark from "@/components/sections/footer/FooterJuggleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="panel" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillMenu
          brand="The Daily Plate"
          navItems={[
            {
              name: "Menu",
              href: "#product-sticker-shelf"
            },
            {
              name: "Our Story",
              href: "#features-mascot-claims-1"
            },
            {
              name: "Why Us",
              href: "#features-sticker-services"
            },
            {
              name: "Contact",
              href: "#contact-band-form"
            }
          ]}
          cta={{
            text: "Visit Us",
            href: "#contact-band-form"
          }}
          note="Wholesome, farm-to-table dining made fresh daily"
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="panel" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="contact" data-section="footer">
        <FooterJuggleWordmark
          brand="The Daily Plate"
          links={[
            {
              text: "Menu",
              href: "#menu"
            },
            {
              text: "About",
              href: "#features-mascot-claims-1"
            },
            {
              text: "FAQ",
              href: "#faq-pop-rows"
            },
            {
              text: "Contact",
              href: "#contact-band-form"
            }
          ]}
          copyright="© 2026 The Daily Plate. All rights reserved."
          tagline="Fresh, local, seasonal dining open daily from 8:00 AM to 4:00 PM."
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/baked-fish-dorado-with-lemon-fresh-salad-white-plate_2829-11062.jpg?_wi=2",
              imageAlt: "Grilled fish served with fresh seasonal salad"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/diet-menu-healthy-salad-fresh-vegetables-tomatoes-egg-onion-healthy-meal-concept_1150-37839.jpg",
              imageAlt: "Fresh garden salad topped with hard boiled eggs"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-delicious-sandwiches-with-avocado-red-tomatoes-grey-background-lunch-snack-burger-sandwich-meal_140725-77104.jpg",
              imageAlt: "Avocado and tomato artisanal sandwiches on sourdough"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/salmon-avocado-salad-rustic-wooden-table_123827-20477.jpg?_wi=2",
              imageAlt: "Salmon and fresh avocado salad bowl"
            }
          ]}
        />
      </footer>
    </div>
  );
}
