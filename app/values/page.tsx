const values = [
  {
    title: "Authenticity and Honesty",
    nickname: "The Eternal Embrace",
    description:
      "Satha embodies the sacred, sincere, and honest sensation of a mother’s embrace, bringing authenticity and honesty to everything we do.",
  },
  {
    title: "Equality and Respect",
    nickname: "The Unifying Bond",
    description:
      "We connect artisans, customers, and community as one family, built on equality and respect—a sense of belonging and togetherness.",
  },
  {
    title: "Inspiration and Adaptation",
    nickname: "The Gentle Harmony",
    description:
      "Drawing inspiration from the universe, Satha brings techniques and compassion together, fostering harmony between humans and the environment.",
  },
  {
    title: "Heritage and Tradition",
    nickname: "The Timeless Legacy",
    description:
      "Honoring rich cultural heritage and traditional techniques, weaving them into modern creations that tell a story.",
  },
  {
    title: "Sustainability and Responsibility",
    nickname: "The Conscious Choice",
    description:
      "Prioritizing eco-friendly practices, sustainable materials, and responsible sourcing to enrich lives and protect the planet.",
  },
  {
    title: "Empowerment and Community",
    nickname: "The Collective Rise",
    description:
      "Empowering artisans, supporting local communities, and fostering inclusivity so everyone can thrive and grow together.",
  },
  {
    title: "Innovation and Creativity",
    nickname: "The Endless Journey",
    description:
      "Embracing innovation, experimentation, and creativity to push the boundaries of art, design, and craftsmanship.",
  },
  {
    title: "Transparency and Trust",
    nickname: "The Open Heart",
    description:
      "Operating with transparency, integrity, and trust, building strong, genuine relationships with all stakeholders.",
  },
];

const cosmic = [
  {
    title: "5 Elements",
    items: [
      "Earth (stability)",
      "Water (fluidity)",
      "Fire (passion)",
      "Air (freedom)",
      "Ether (divine connection)",
    ],
  },
  {
    title: "5 Senses",
    items: [
      "Touch (sensuality)",
      "Sight (vision)",
      "Hearing (intuition)",
      "Smell (memory)",
      "Taste (experience)",
    ],
  },
  {
    title: "7 Chakras",
    items: [
      "Root (grounding)",
      "Sacral (creativity)",
      "Solar Plexus (empowerment)",
      "Heart (love)",
      "Throat (expression)",
      "Third Eye (insight)",
      "Crown (enlightenment)",
    ],
  },
  {
    title: "Trinity of Time",
    items: [
      "Past (heritage)",
      "Present (awareness)",
      "Future (evolution)",
    ],
  },
];

export default function ValuesPage() {
  return (
    <main className="max-w-5xl mx-auto py-16 px-4">
      <h1 className="font-heading text-3xl mb-8 text-center">Values & Philosophy</h1>
      {/* Brand Values */}
      <section className="mb-12">
        <h2 className="font-heading text-2xl mb-6 text-navy text-center">Our 8 Brand Values</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {values.map((value) => (
            <div key={value.title} className="rounded-xl bg-beige border border-navy/10 shadow p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-heading text-xl text-navy mb-1">{value.title}</h3>
              <div className="text-sm text-accent font-heading mb-1">{value.nickname}</div>
              <p className="font-body text-navy/80 text-base">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Cosmic Inspiration */}
      <section className="mb-12">
        <h2 className="font-heading text-2xl mb-6 text-navy text-center">Cosmic Inspiration</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {cosmic.map((group) => (
            <div key={group.title} className="rounded-xl bg-turquoise/10 border border-turquoise/20 p-6">
              <h3 className="font-heading text-lg text-turquoise mb-2">{group.title}</h3>
              <ul className="list-disc ml-6 text-navy/80 text-base">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      {/* Testimonials Placeholder */}
      <section className="text-center py-8">
        <h2 className="font-heading text-xl mb-2 text-navy">Testimonials</h2>
        <p className="text-navy/60">“Coming soon: Stories and voices from our artisans, customers, and community.”</p>
      </section>
    </main>
  );
} 