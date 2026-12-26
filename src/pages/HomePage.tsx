import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import SecurityTrustSection from "@/components/sections/trust/SecurityTrustSection";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Casa Interior"
          script="Ahmedabad"
          labelLeft="Turnkey Studio"
          labelRight="SG Highway"
          marquee={[
            "Turnkey Design",
            "SG Highway",
            "4.5 Rating",
            "Open Sundays",
            "Display Center",
            "Private Consultations"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/bed-with-nightstand-pendant-lamp-showroom-styled-bedroom_169016-71049.jpg?_wi=1"
          imageAlt="showroom styled bedroom interior"
          cta={{
            text: "Book Visit",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Residential Design",
              description: "Customized home design solutions crafted for modern living and comfort.",
              imageSrc: "https://img.b2bpic.net/free-photo/bed-with-nightstand-pendant-lamp-showroom-styled-bedroom_169016-71049.jpg?_wi=2",
              imageAlt: "showroom styled bedroom interior"
            },
            {
              title: "Commercial Spaces",
              description: "Dynamic office and retail environments designed for productivity.",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-ai-tech-agency-workspace-providing-custom-software-development-services_482257-120228.jpg",
              imageAlt: "modern office workspace"
            },
            {
              title: "Modular Kitchens",
              description: "Functional, modern kitchen layouts tailored to your culinary style.",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-kitchen-interior-with-large-island-ovens-contemporary-home-design-with-lighting_169016-72662.jpg",
              imageAlt: "luxury kitchen with large island"
            },
            {
              title: "Turnkey Execution",
              description: "End-to-end project management from initial layout to final handover.",
              imageSrc: "https://img.b2bpic.net/free-photo/colored-cloths-assortment-with-natural-pigments_23-2148734438.jpg",
              imageAlt: "hands holding colorful fabric swatches"
            },
            {
              title: "Display Center",
              description: "Explore full-scale material mockups at our SG Highway studio.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-luxury-authentic-dining-room-interior-design_53876-128708.jpg",
              imageAlt: "modern dining room with olive tree"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111480.jpg"
          imageAlt="Luxury bedroom interior with rich furniture and scenic view from walkout deck"
          cta={{
            text: "Book Walkthrough",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="PORTFOLIO"
          quote="Every space we design balances functionality, comfort, and modern elegance."
          credit="Molly Okafor, Lead Designer"
          imageSrc="https://img.b2bpic.net/free-photo/stylish-orange-bookshelf-with-decorative-items_23-2151988679.jpg"
          imageAlt="Stylish orange bookshelf with decorative items"
          items={[
            {
              title: "Luxury Kitchen Island",
              imageSrc: "https://img.b2bpic.net/free-photo/interior-shot-modern-house-kitchen-with-large-windows_181624-24368.jpg",
              imageAlt: "Interior shot of a modern house kitchen with large windows"
            },
            {
              title: "Executive Workspace",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-home-office-with-desk-chair-bookshelves_9975-33099.jpg",
              imageAlt: "Modern home office with desk chair and bookshelves"
            },
            {
              title: "Master Bedroom Suite",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-shot-bedroom-with-interior-stuff-beige-tones_181624-33128.jpg",
              imageAlt: "High angle shot of a bedroom with interior stuff in beige tones"
            },
            {
              title: "Contemporary Dining",
              imageSrc: "https://img.b2bpic.net/free-photo/room-house-decorated-with-brazilian-folklore-design_23-2150794165.jpg",
              imageAlt: "Room in house decorated with brazilian folklore design"
            },
            {
              title: "Material & Swatch Hub",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-colored-cloths-arrangement-with-natural-pigments_23-2148734441.jpg",
              imageAlt: "Flat lay colored cloths arrangement with natural pigments"
            },
            {
              title: "Custom Bathroom Vanity",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-luxury-bathroom-toiley-interior_74190-4131.jpg",
              imageAlt: "Beautiful luxury bathroom and toiley interior"
            }
          ]}
        />
      </div>

      <div id="trust-security" data-webild-section="SecurityTrustSection" data-webild-section-id="SecurityTrustSection-1" data-section="trust-security">
        <SecurityTrustSection />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Visiting the SG Highway display center made selecting finishes so simple. Our turnkey villa is stunning!",
              name: "Katie Patel",
              role: "Homeowner, Ahmedabad"
            },
            {
              quote: "Casa Interior Studio completed our apartment on schedule with flawless custom furniture and lighting.",
              name: "Jacob Turner",
              role: "Homeowner, Jagatpur"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/room-interior-hotel-bedroom_23-2150683429.jpg"
          imageAlt="Room interior of hotel bedroom"
          ariaLabel="Client testimonials"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Frequently Asked Questions"
          script="Design FAQs"
          items={[
            {
              title: "Are you open on Sundays?",
              description: "Yes, we are open on Sundays from 10 AM to 4 PM, specifically for busy professionals who cannot visit during weekdays."
            },
            {
              title: "What areas do you serve?",
              description: "We serve all across Ahmedabad and surrounding regions."
            },
            {
              title: "Where is your Display Center located?",
              description: "Our physical Display Center is located at A 422, Money Plant High Street, S G Highway, Jagatpur Rd, Gota, Ahmedabad, Gujarat 382470."
            },
            {
              title: "How do turnkey design services work?",
              description: "We manage the entire project lifecycle, from initial concept swatches and material selection at our SG Highway studio to full onsite execution."
            },
            {
              title: "How are my floor plans and contact details protected?",
              description: "All enquiries use SSL-encrypted submission with built-in spam protection. Your contact information, residence address, and floor plans remain strictly confidential and are never shared with third-party brokers or published without your written permission."
            },
            {
              title: "Do I receive written scope and material approvals before work starts?",
              description: "Yes. Every turnkey engagement is backed by a clear written scope of work, itemized material selections reviewed in person at our Display Center, and stage-wise sign-offs before each phase begins."
            }
          ]}
          cta={{
            text: "Book a Consultation",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Book Studio Visit"
          script="visit"
          highlightBadge="Open Sundays · Private Walkthroughs"
          options={[
            "Display Center Visit",
            "Turnkey Residential",
            "Commercial Interior",
            "Modular Kitchen",
            "Online Estimate"
          ]}
          submitText="Book Visit Now"
          whatsappUrl="https://wa.me/918401111277"
          whatsappText="WhatsApp Consultation"
          imageSrc="https://img.b2bpic.net/free-photo/bed-with-nightstand-pendant-lamp-showroom-styled-bedroom_169016-71049.jpg?_wi=1"
          imageAlt="luxury interior design studio material display center marble wood samples"
          details={[
            {
              label: "Display Center",
              value: "A 422, Money Plant High Street, S G Highway, Jagatpur Rd, Gota, Ahmedabad, Gujarat 382470"
            },
            {
              label: "Opening Hours",
              value: "Mon–Sat: 10:00 AM – 7:00 PM · Sun: 10:00 AM – 4:00 PM"
            },
            {
              label: "Phone & WhatsApp",
              value: "+91 84011 11277"
            },
            {
              label: "Email & Instagram",
              value: "info@casainteriorstudio.com · @casa_interior_studio"
            }
          ]}
          labels={{
            name: "Full Name",
            email: "Email Address",
            phone: "Phone / WhatsApp",
            enquiry: "Project Type",
            message: "Describe Your Space",
            sending: "Sending...",
            sent: "Request Sent",
            error: "Error sending message",
            thanks: "Thank you! Your confidential enquiry has been received and we will reach out shortly."
          }}
        />
      </div>
    </>
  );
}
