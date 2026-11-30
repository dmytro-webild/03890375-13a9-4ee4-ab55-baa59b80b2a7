import HeroDrift from "@/components/sections/hero/HeroDrift";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import TeamTintPortraits from "@/components/sections/team/TeamTintPortraits";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ModelStage from "@/components/kit/ModelStage";
import GymPowerStation from "@/components/models/GymPowerStation";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ModelStage model={<GymPowerStation color="rgb(255, 69, 0)" />} />

      <LoaderParticleCount
        brand="FORGE 3D"
        label="Initializing 3D Machinery"
        introDelay={1.4}
      />

      <div
        id="home"
        data-webild-section="HeroDrift"
        data-webild-section-id="HeroDrift-1"
        data-section="home"
        data-model='[{"x":0.35,"y":0,"ry":-30,"scale":1.05}]'
      >
        <HeroDrift
          title="ENGINEERED FOR EXTREME STRENGTH"
          description="Commercial-grade 3D power racks, dual cable systems, and custom strength rigs built with precision 11-gauge steel."
          tags={[
            "11-Gauge Steel",
            "1,500 LB Rated",
            "Dual Pulley Rigs"
          ]}
          primaryButton={{
            text: "Explore Lineup",
            href: "#services"
          }}
          introDelay={1.4}
        />
      </div>

      <div
        id="services"
        data-webild-section="ServicesTiltCards"
        data-webild-section-id="ServicesTiltCards-1"
        data-section="services"
        data-model='[{"x":-0.42,"y":0,"ry":45,"scale":1.1}]'
      >
        <ServicesTiltCards
          tag="PRODUCT LINEUP"
          title="Heavy-duty commercial machines"
          items={[
            {
              title: "Titan Power Rack",
              description: "Modular 4-post power cage with multi-grip pull-up bar, magnetic J-cups, and integrated cable attachments.",
              imageSrc: "https://images.pexels.com/photos/19025670/pexels-photo-19025670.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Heavy duty gym barbell rack",
              href: "#model",
              linkText: "Inspect 3D Rack"
            },
            {
              title: "Vanguard Cable Station",
              description: "Dual weight stack pulley system with 2:1 ratio, 18 vertical adjustments, and aircraft-grade steel cables.",
              imageSrc: "https://images.pexels.com/photos/3888409/pexels-photo-3888409.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Cable crossover gym machine",
              href: "#model",
              linkText: "Inspect Pulley Rigs"
            },
            {
              title: "Apex Utility Bench",
              description: "7-position incline workout bench rated for 1,000 lbs with antimicrobial vinyl and rear transport wheels.",
              imageSrc: "https://images.pexels.com/photos/6922167/pexels-photo-6922167.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Adjustable gym bench",
              href: "#model",
              linkText: "Inspect Bench Specs"
            }
          ]}
          linkText="Download full catalog"
        />
      </div>

      <div
        id="model"
        data-webild-section="AboutParticleShape"
        data-webild-section-id="AboutParticleShape-1"
        data-section="model"
        data-model='[{"x":0,"y":0.05,"ry":130,"explode":0.85,"spread":0.7,"scale":1.2}]'
      >
        <AboutParticleShape
          title="CAD Precision & 3D Engineering"
          description="Every machine component is FEA stress-tested to ensure zero frame flex under extreme heavy loads."
          note="Laser-cut height indicators & solid chrome guide rods."
          hint="Hover to inspect internal assembly"
          touchHint="Drag to rotate 3D machine"
          primaryButton={{
            text: "View Commercial Tiers",
            href: "#pricing"
          }}
        />
      </div>

      <div
        id="pricing"
        data-webild-section="PricingGlassTiers"
        data-webild-section-id="PricingGlassTiers-1"
        data-section="pricing"
        data-model='[{"x":0.44,"y":-0.05,"ry":-65,"scale":1.0}]'
      >
        <PricingGlassTiers
          tag="COMMERCIAL PACKAGES"
          title="Facility outfitting options"
          items={[
            {
              title: "Studio Rig",
              price: "$2,499",
              period: "per station",
              description: "Ideal for boutique training studios and personal home gyms.",
              features: [
                "4-Post Heavy Power Rack",
                "Adjustable Utility Bench",
                "230 LB Bumper Plate Set",
                "10-Year Frame Warranty"
              ],
              button: {
                text: "Get Quote",
                href: "#contact"
              }
            },
            {
              title: "Athletic Pro",
              price: "$4,999",
              period: "per station",
              description: "Full commercial setup for high school & collegiate weight rooms.",
              features: [
                "Dual Cable Power Station",
                "Pro Adjustable Incline Bench",
                "450 LB Urethane Plate Set",
                "Multi-Grip Pull-Up Bar",
                "Lifetime Commercial Warranty"
              ],
              button: {
                text: "Order Pro Package",
                href: "#contact"
              }
            },
            {
              title: "Performance Center",
              price: "$9,899",
              period: "per station",
              description: "Custom branded multi-station rig for professional sports clubs.",
              features: [
                "4-Station Connected Cable Rig",
                "Dual 250 LB Weight Stacks",
                "Custom Color Powder Coat",
                "Laser-Cut Brand Nameplate",
                "White-Glove Onsite Assembly"
              ],
              button: {
                text: "Custom Design Consultation",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div
        id="team"
        data-webild-section="TeamTintPortraits"
        data-webild-section-id="TeamTintPortraits-1"
        data-section="team"
        data-model='[{"x":-0.45,"y":0,"ry":20,"scale":0.95}]'
      >
        <TeamTintPortraits
          tag="ENGINEERING & DESIGN"
          title="Built by biomechanics experts"
          items={[
            {
              name: "Marcus Vance",
              role: "Chief Structural Engineer",
              imageSrc: "https://images.pexels.com/photos/27684596/pexels-photo-27684596.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Marcus Vance structural engineer"
            },
            {
              name: "Dr. Elena Rostova",
              role: "Head of Biomechanics",
              imageSrc: "https://images.pexels.com/photos/7153874/pexels-photo-7153874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Dr. Elena Rostova biomechanics specialist"
            },
            {
              name: "David Sterling",
              role: "Industrial Design Director",
              imageSrc: "https://images.pexels.com/photos/3856091/pexels-photo-3856091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Sterling industrial designer"
            },
            {
              name: "Sarah Jenkins",
              role: "Manufacturing Quality Lead",
              imageSrc: "https://images.pexels.com/photos/9065270/pexels-photo-9065270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Jenkins quality lead"
            },
            {
              name: "James Thorne",
              role: "Commercial Operations",
              imageSrc: "https://images.pexels.com/photos/262391/pexels-photo-262391.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James Thorne commercial lead"
            },
            {
              name: "Maya Lin",
              role: "Custom Rigs Specialist",
              imageSrc: "https://picsum.photos/seed/391192489/1200/800",
              imageAlt: "Maya Lin custom rigs specialist"
            }
          ]}
        />
      </div>

      <div
        id="testimonial"
        data-webild-section="TestimonialPaperCarousel"
        data-webild-section-id="TestimonialPaperCarousel-1"
        data-section="testimonial"
        data-model='[{"x":0.38,"y":0,"ry":180,"scale":1.05}]'
      >
        <TestimonialPaperCarousel
          tag="FACILITY REVIEWS"
          title="Trusted by elite gyms & strength coaches"
          items={[
            {
              quote: "The structural rigidity of FORGE 3D power stations is unmatched. Even under 800 lb squat loads, there is zero frame flex.",
              name: "Coach Brandon Miller",
              role: "Director of Athletic Performance",
              imageSrc: "https://picsum.photos/seed/1467591401/1200/800",
              imageAlt: "Coach Brandon Miller portrait"
            },
            {
              quote: "The 3D exploded interactive models made facility planning effortless. We outfitted our entire 10,000 sq ft weight room seamlessly.",
              name: "Jessica Rivera",
              role: "Commercial Gym Owner",
              imageSrc: "https://picsum.photos/seed/92602999/1200/800",
              imageAlt: "Jessica Rivera gym owner portrait"
            },
            {
              quote: "Smooth cable travel and bulletproof laser-cut steel posts. Our members love the custom powder coat finish.",
              name: "Derek Hayes",
              role: "Head Strength & Conditioning Coach",
              imageSrc: "https://picsum.photos/seed/1292745973/1200/800",
              imageAlt: "Derek Hayes strength coach portrait"
            }
          ]}
        />
      </div>

      <div
        id="contact"
        data-webild-section="ContactInlineField"
        data-webild-section-id="ContactInlineField-1"
        data-section="contact"
        data-model='[{"x":0,"y":-0.15,"ry":0,"scale":0.9}]'
      >
        <ContactInlineField
          title="Request a custom 3D gym layout & pricing."
          namePlaceholder="Facility / Organization name"
          emailPlaceholder="Work email address"
          buttonText="Request 3D Consultation"
          successText="Consultation request received! A FORGE 3D specialist will contact you within 24 hours."
          errorText="Please enter a valid work email."
          sendingText="Submitting request..."
          sendErrorText="Request failed. Please try again."
        />
      </div>
    </>
  );
}
