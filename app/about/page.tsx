export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4">
      {/* Logo Concept */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl font-heading">∞</span>
          <h1 className="font-heading text-3xl">About SATHA</h1>
        </div>
        <h2 className="font-heading text-xl mb-2">Logo Concept</h2>
        <p className="mb-2">
          The logo features the infinity symbol <b>“∞”</b> with a subtle twist. The two loops are designed to resemble a thread or yarn, symbolizing connection and weaving. The asymmetry creates a sense of movement and fluidity, representing the infinite connections and possibilities SATHA stands for.
        </p>
      </section>

      {/* Founders' Story */}
      <section className="mb-10">
        <h2 className="font-heading text-xl mb-2">Founders – Salu & Thanima</h2>
        <p className="mb-2">
          We are the heart and soul of SATHA, infusing it with our passion, creativity, and dedication. Our journey began in school, drawn to creative arts and design. Though life took us on different paths—Salu in nursing and hospital administration, Thanima in architecture—our hearts remained rooted in art.
        </p>
        <p className="mb-2">
          For 7 years, we felt unfulfilled. Our conversations always returned to art, design, and fashion. We let go of our fears and struggles, turning anxiety into art. This transformative journey led us to discover our IKIGAI—our own brand, SATHA.
        </p>
        <p className="mb-2">
          SATHA is more than a brand; it’s an emotion where past meets present, heritage meets modern. Through storytelling and weaves, we share universe stories that move, transform, shape, heal, and connect us.
        </p>
      </section>

      {/* Vision, Mission, Purpose */}
      <section className="mb-10">
        <h2 className="font-heading text-xl mb-2">Vision</h2>
        <p className="mb-2 italic">"To be the beacon of authentic, compassionate, and sustainable living, weaving together tradition, universe, and innovation to create a harmonious world where every individual can thrive."</p>
        <ul className="list-disc ml-6 mb-4 text-sm">
          <li>Empower a global community that embraces cultural heritage, environmental responsibility, and creative expression.</li>
          <li>Become the symbol of timeless elegance, sustainable luxury, and heartfelt connections.</li>
          <li>Revolutionize the way we live, create, and interact by merging traditional wisdom, modern innovation, and ecological consciousness.</li>
        </ul>
        <h2 className="font-heading text-xl mb-2">Mission</h2>
        <p className="mb-2 italic">"To craft meaningful connections between people, nature, and heritage, through authentic, sustainable, and compassionate creations that inspire a sense of belonging, empowerment, and harmony."</p>
        <ul className="list-disc ml-6 mb-4 text-sm">
          <li>Design and curate experiences that bridge tradition and innovation, fostering inclusivity, stewardship, and creative expression.</li>
          <li>Create timeless, eco-friendly, and culturally sensitive products that enrich lives and support artisans.</li>
          <li>Empower individuals and communities to embrace their unique stories and celebrate diversity.</li>
        </ul>
        <h2 className="font-heading text-xl mb-2">Purpose</h2>
        <p className="mb-2">SATHA bridges the gap between makers and consumers, concept and design, and nature and product, fostering meaningful connections and promoting harmony across the spectrum.</p>
      </section>

      {/* Timeline / Journey */}
      <section className="mb-10">
        <h2 className="font-heading text-xl mb-2">Our Journey</h2>
        <ol className="list-decimal ml-6 text-sm space-y-2">
          <li>School days: Bonded by a love for creative arts and design.</li>
          <li>Different career paths: Salu in healthcare, Thanima in architecture.</li>
          <li>Years of feeling unfulfilled, always returning to art in conversation.</li>
          <li>Letting go of fear and struggle, turning anxiety into art.</li>
          <li>Found our IKIGAI—created SATHA, where past meets present and heritage meets modern.</li>
        </ol>
      </section>
    </main>
  );
} 