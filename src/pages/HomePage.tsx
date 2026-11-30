import HeroDrift from "@/components/sections/hero/HeroDrift";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import TeamTintPortraits from "@/components/sections/team/TeamTintPortraits";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="prism"
      />

      <LoaderParticleCount
        brand="BGMI Elite"
        label="Initializing Arena"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Dominate the Arena"
          description="Compete in high-stakes BGMI tournaments, track real-time match stats, and rise through ranks against top mobile players."
          tags={[
            "Pro Tournaments",
            "Real-Time Stats",
            "BGMI Esports"
          ]}
          primaryButton={{
            text: "Join Match",
            href: "#pricing"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="TOURNAMENT MODES"
          title="Choose your drop zone"
          items={[
            {
              title: "Ranked Solo",
              description: "Prove your individual gunplay and circle positioning in lone survival queues.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-curly-guy-playing-video-game-mobile-phone-watching-video-smartphone-screen-smiling-standing-white-background_176420-49477.jpg",
              imageAlt: "Happy curly guy playing video game on mobile phone watching video on smartphone screen and smiling standing over white background",
              href: "#model",
              linkText: "View solo rules"
            },
            {
              title: "Squad Warfare",
              description: "Coordinate tactical pushes and rotations with your four-person roster.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-couple-having-great-time_273609-36713.jpg",
              imageAlt: "Young beautiful couple having a great time",
              href: "#model",
              linkText: "View squad rules"
            },
            {
              title: "Clans League",
              description: "Represent your clan in structured seasonal weekend points tables.",
              imageSrc: "https://img.b2bpic.net/free-photo/gradient-illuminated-neon-gaming-desk-setup-with-keyboard_23-2149529414.jpg",
              imageAlt: "Gradient illuminated neon gaming desk setup with keyboard",
              href: "#model",
              linkText: "View clan standings"
            }
          ]}
          linkText="Explore formats"
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Engineered for victory"
          description="Tools and match features built to support serious competitive gaming."
          note="Dedicated high tickrate server infrastructure."
          hint="Hover to inspect"
          touchHint="Drag to rotate"
          primaryButton={{
            text: "View Passes",
            href: "#pricing"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="ENTRY TIERS"
          title="Pick your competitive pass"
          items={[
            {
              title: "Free Pass",
              price: "₹0",
              period: "per month",
              description: "Entry level rank access for solo players.",
              features: [
                "Solo scrim access",
                "Standard stats tracking",
                "Community lobby entry"
              ],
              button: {
                text: "Get started",
                href: "#contact"
              }
            },
            {
              title: "Pro Pass",
              price: "₹499",
              period: "per month",
              description: "Full access to weekly cash tournaments.",
              features: [
                "Squad tournament queues",
                "Cash prize eligibility",
                "Priority match support"
              ],
              button: {
                text: "Join Pro",
                href: "#contact"
              }
            },
            {
              title: "Elite Pass",
              price: "₹1,499",
              period: "per month",
              description: "Complete tournament and clan hosting tools.",
              features: [
                "Unlimited event passes",
                "Clan league slotting",
                "1-on-1 replay breakdown"
              ],
              button: {
                text: "Join Elite",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamTintPortraits" data-webild-section-id="TeamTintPortraits-1" data-section="team">
        <TeamTintPortraits
          tag="Tournament Staff"
          title="Managed by veterans"
          items={[
            {
              name: "James Bennett",
              role: "Tournament Director",
              imageSrc: "https://img.b2bpic.net/free-photo/positive-man-with-toothy-smiles-listens-favorite-audio-track-via-headphones-looks-away-thoughtfully-dressed-casual-t-shirt-poses-against-dark-green-wall_273609-44533.jpg",
              imageAlt: "Positive man with toothy smiles listens to favorite audio track via headphones looks away thoughtfully dressed in casual t shirt poses against dark green wall"
            },
            {
              name: "Rachel Patel",
              role: "League Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/old-woman-listening-music_1194-962.jpg",
              imageAlt: "Old woman listening music"
            },
            {
              name: "Owen Hayes",
              role: "Lead Referee",
              imageSrc: "https://img.b2bpic.net/free-photo/joyful-young-handsome-caucasian-man-wearing-headphones-listening-music-with-closed-eyes-raised-fists-isolated-white_141793-84243.jpg",
              imageAlt: "Joyful young handsome caucasian man wearing headphones listening to music with closed eyes and raised fists isolated on white"
            },
            {
              name: "Olivia Shaw",
              role: "Anti-Cheat Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-pensive-mature-woman-working-laptop-cafe_1262-18994.jpg",
              imageAlt: "Portrait of pensive mature woman working at laptop in cafe"
            },
            {
              name: "Nathan Foster",
              role: "Operations Head",
              imageSrc: "https://img.b2bpic.net/free-photo/young-sporty-man-wearing-sportswear-headband-with-headphones-surprised_141793-37324.jpg",
              imageAlt: "Young sporty man wearing sportswear and headband with headphones surprised "
            },
            {
              name: "Natalie Hughes",
              role: "Player Relations Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-stylish-woman-sitting-armchair-talking-with-telephone-serious-business_114579-49674.jpg",
              imageAlt: "Young stylish woman sitting in armchair talking with telephone for serious business."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="PLAYER FEEDBACK"
          title="Voices of the Arena"
          items={[
            {
              quote: "BGMI Elite has delivered the best tournament experience so far with anti-cheat checks and clean lobbies.",
              name: "Natalie Hughes",
              role: "Pro BGMI Player",
              imageSrc: "https://img.b2bpic.net/free-photo/man-watching-streaming-service-his-phone_23-2149047360.jpg",
              imageAlt: "Man watching streaming service on his phone"
            },
            {
              quote: "Fair play is guaranteed every season. The bracket progression and referee updates keep every match clean.",
              name: "Nathan Foster",
              role: "Esports Clan Leader",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-beautiful-young-brunette-woman_273609-36665.jpg",
              imageAlt: "Close up portrait of beautiful young brunette woman"
            },
            {
              quote: "The tournament platform is smooth and lag free. Joining custom room matches with my squad takes seconds.",
              name: "Olivia Shaw",
              role: "Competitive Squad Captain",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-gamer-competing-pvp-online-multiplayer-game-using-mic_482257-116047.jpg",
              imageAlt: "Close up of gamer competing in PvP online multiplayer game using mic"
            },
            {
              quote: "Highly competitive and professional match hosting. These organized tournaments consistently bring out the top teams.",
              name: "Owen Hayes",
              role: "Mobile Esports Streamer",
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-concept-carefree-guy-with-red-hair-dancing-having-fun-listening-music-headphones-st_1258-144860.jpg",
              imageAlt: "Lifestyle concept carefree guy with red hair dancing and having fun listening music in headphones st"
            },
            {
              quote: "Easy to enter custom matches and test squad tactics against the strongest players across the entire circuit.",
              name: "Rachel Patel",
              role: "Scrum Cup Winner",
              imageSrc: "https://img.b2bpic.net/free-photo/sideways-man-sitting-couch-with-tablet_23-2148823464.jpg",
              imageAlt: "Sideways man sitting on the couch with a tablet"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Claim your slot."
          namePlaceholder="Leader name"
          emailPlaceholder="Player email"
          buttonText="Register squad"
          successText="Spot reserved! We sent match details to your squad email."
          errorText="Please enter a valid player email to join."
          sendingText="Registering..."
          sendErrorText="Registration failed. Try again."
        />
      </div>
    </>
  );
}
