import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import FeaturesMascotClaims from "@/components/sections/features/FeaturesMascotClaims";
import ProductStickerShelf from "@/components/sections/product/ProductStickerShelf";
import FeaturesStickerServices from "@/components/sections/features/FeaturesStickerServices";
import TestimonialBubbleCarousel from "@/components/sections/testimonial/TestimonialBubbleCarousel";
import FaqPopRows from "@/components/sections/faq/FaqPopRows";
import ContactBandForm from "@/components/sections/contact/ContactBandForm";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";

export default function HomePage() {
  return (
    <>
      <LoaderStackLayers
        label="Gathering today's local harvest"
      />

      <div id="menu" data-webild-section="HeroPopTrio" data-webild-section-id="HeroPopTrio-1" data-section="menu">
        <HeroPopTrio
          label="Fresh & Seasonal"
          title="The Daily Plate"
          description="Experience wholesome farm to table dining in our community. Join us for a meal made with fresh, locally sourced seasonal ingredients."
          cta={{
            text: "See Our Menu",
            href: "#menu"
          }}
          introDelay={1.1}
          items={[
            {
              imageSrc: "photo://gourmet farm to table dish with roasted vegetables and fresh herbs",
              imageAlt: "Gourmet farm to table dish with roasted vegetables and fresh herbs"
            },
            {
              imageSrc: "photo://fresh artisan salmon avocado bowl with microgreens",
              imageAlt: "Fresh artisan salmon avocado bowl with microgreens"
            },
            {
              imageSrc: "photo://crusty sourdough bread loaf sliced on wooden board",
              imageAlt: "Crusty sourdough bread loaf sliced on wooden board"
            },
            {
              imageSrc: "photo://vibrant colorful seasonal garden salad with edible flowers",
              imageAlt: "Vibrant colorful seasonal garden salad with edible flowers"
            }
          ]}
          sticker={{
            imageSrc: "photo://fresh organic tomatoes on vine with basil",
            imageAlt: "Fresh organic tomatoes on vine with basil"
          }}
        />
      </div>

      <div id="features-mascot-claims-1" data-webild-section="FeaturesMascotClaims" data-webild-section-id="FeaturesMascotClaims-1" data-section="features-mascot-claims-1">
        <FeaturesMascotClaims
          label="Our Story"
          title="Crafted with Care"
          imageSrc="https://img.b2bpic.net/free-photo/closeup-plate-with-fresh-chopped-vegetables-kitchen-table_169016-43570.jpg"
          imageAlt="chopped vegetables on kitchen table"
          claimsLeft={[
            "Local produce",
            "100% organic",
            "Fresh daily"
          ]}
          claimsRight={[
            "Farm to table",
            "Seasonal menu",
            "Honest food"
          ]}
          badge="Farm Fresh"
          stickers={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tomatoes-salad-leaves-beans-rice_661915-390.jpg"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/shot-round-baked-delicious-bread-based-sourdough-gluten-free-beige-studio-background-healthy-food-dieting-nutrition-concept-cooking-balanced-food-whole-grains-agriculture_273609-38090.jpg"
            }
          ]}
          edges="top"
          topColor="var(--background)"
        />
      </div>

      <div id="product-sticker-shelf" data-webild-section="ProductStickerShelf" data-webild-section-id="ProductStickerShelf-1" data-section="product-sticker-shelf">
        <ProductStickerShelf
          buyText="Visit Us"
          title="Seasonal Favorites"
          items={[
            {
              name: "Avocado Toast",
              description: "Fresh bread, smashed avocado, seeds.",
              imageSrc: "https://img.b2bpic.net/free-photo/avocado-toast-whole-grain-bread-with-vegetables-yellow-red-tomatoes_114579-3888.jpg",
              imageAlt: "Avocado toast on whole grain bread with vegetables,yellow and red tomatoes",
              href: "#contact-band-form"
            },
            {
              name: "Farm Fresh Salad",
              description: "Market greens, radish, honey lime.",
              imageSrc: "https://img.b2bpic.net/free-photo/diet-menu-healthy-salad-fresh-vegetables-tomatoes-egg-onion-healthy-meal-concept_1150-37838.jpg",
              imageAlt: "Diet menu. Healthy salad of fresh vegetables tomatoes, egg, Onion. Healthy meal concept.",
              href: "#contact-band-form"
            },
            {
              name: "Roasted Roots Bowl",
              description: "Seasonal root veggies, quinoa, tahini.",
              imageSrc: "https://img.b2bpic.net/free-photo/hasselbeckstyle-chopped-root-vegetables-black-tray_127032-2928.jpg",
              imageAlt: "Hasselbeckstyle chopped root vegetables on a black tray",
              href: "#contact-band-form"
            },
            {
              name: "Daily Gourmet Press",
              description: "Grilled bread, seasonal veggies.",
              imageSrc: "https://img.b2bpic.net/free-photo/healthy-spinach-tomato-cheese-sandwich-wooden-table_123827-32385.jpg",
              imageAlt: "Healthy spinach tomato and cheese sandwich on wooden table",
              href: "#contact-band-form"
            },
            {
              name: "Berry Harvest Tart",
              description: "Fresh berries, almond crust, cream.",
              imageSrc: "https://img.b2bpic.net/free-photo/toast-with-avocado_23-2148574490.jpg",
              imageAlt: "Toast with avocado",
              href: "#contact-band-form"
            },
            {
              name: "Berry Elixir",
              description: "Fresh berries, agave, sparkling water.",
              imageSrc: "https://img.b2bpic.net/free-photo/mixed-berries-with-yogurt-smoothies_1339-4239.jpg",
              imageAlt: "mixed berries with yogurt smoothies",
              href: "#contact-band-form"
            },
            {
              name: "Sourdough Loaf",
              description: "Crusty house-made sourdough bread.",
              imageSrc: "https://img.b2bpic.net/free-photo/freshly-baked-loaf-sourdough-bread-with-slice-cut-off-displayed-rustic-wooden-table-with-wheat-stalks_9975-124860.jpg",
              imageAlt: "A freshly baked loaf of sourdough bread with a slice cut off displayed on a rustic wooden table with wheat stalks",
              href: "#contact-band-form"
            }
          ]}
          topColor="var(--deep)"
          edges="top"
        />
      </div>

      <div id="features-sticker-services" data-webild-section="FeaturesStickerServices" data-webild-section-id="FeaturesStickerServices-1" data-section="features-sticker-services">
        <FeaturesStickerServices
          linkText="Learn More"
          title="Why Daily Plate?"
          items={[
            {
              title: "Locally Sourced",
              description: "Ingredients delivered daily from nearby local farms.",
              imageSrc: "https://img.b2bpic.net/free-photo/vegetables-with-raw-eggs-spice-table_23-2148114103.jpg",
              imageAlt: "Vegetables with raw eggs and spice on table",
              href: "#menu"
            },
            {
              title: "Season-Driven",
              description: "Our fresh menu shifts with every changing season.",
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-fish-seabass-ingredients-cooking-raw-fish-seabass-with-spices-herbs-black-slate-table-top-view_114579-13.jpg",
              imageAlt: "Fresh fish seabass and ingredients for cooking. Raw fish seabass with spices and herbs on black slate table. Top view.",
              href: "#menu"
            },
            {
              title: "Handcrafted Food",
              description: "Every meal is crafted by hand with real ingredients.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-hands-cut-fresh-round-bread-cutting-board-wooden-background_628469-27.jpg",
              imageAlt: "Man hands cut a fresh round bread on a cutting board on a wooden background",
              href: "#menu"
            }
          ]}
          topColor="var(--secondary)"
          edges="both"
        />
      </div>

      <div id="testimonial-bubble-carousel" data-webild-section="TestimonialBubbleCarousel" data-webild-section-id="TestimonialBubbleCarousel-1" data-section="testimonial-bubble-carousel">
        <TestimonialBubbleCarousel
          label="Our Guests"
          title="What They Say"
          items={[
            {
              quote: "The freshest food in town. Always a highlight of my day.",
              name: "Sarah M.",
              source: "Google"
            },
            {
              quote: "Consistency and quality is unmatched at The Daily Plate.",
              name: "Mark S.",
              source: "Tripadvisor"
            },
            {
              quote: "I love the seasonal menu updates. Always something new.",
              name: "Elena R.",
              source: "Google"
            },
            {
              quote: "Best healthy lunch spot in the entire area.",
              name: "James C.",
              source: "Local Guide"
            },
            {
              quote: "A truly refreshing experience. Will definitely be returning.",
              name: "Claire V.",
              source: "Instagram"
            }
          ]}
        />
      </div>

      <div id="faq-pop-rows" data-webild-section="FaqPopRows" data-webild-section-id="FaqPopRows-1" data-section="faq-pop-rows">
        <FaqPopRows
          label="Good to Know"
          title="Common Questions"
          items={[
            {
              question: "Do I need a reservation?",
              answer: "We are currently operating on a first-come, first-served basis."
            },
            {
              question: "Do you offer vegan options?",
              answer: "Yes, our menu features many seasonal plant-based dishes."
            },
            {
              question: "Where are you located?",
              answer: "We are located at 123 Main Street, right in the town center."
            },
            {
              question: "Do you source ingredients locally?",
              answer: "Yes, we partner with regional farms to serve fresh, seasonal produce daily."
            }
          ]}
          edges="top"
          topColor="var(--background)"
        />
      </div>

      <div id="contact-band-form" data-webild-section="ContactBandForm" data-webild-section-id="ContactBandForm-1" data-section="contact-band-form">
        <ContactBandForm
          submitText="Send Message"
          sentText="Message Sent!"
          sendingText="Sending..."
          errorText="Failed. Try again."
          fields={{
            name: "Your Full Name",
            email: "Your Email Address",
            message: "How can we help you?"
          }}
          title="Get In Touch"
          topColor="var(--secondary)"
          edges="both"
        />
      </div>
    </>
  );
}
