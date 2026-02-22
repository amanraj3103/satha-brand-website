const products = [
  {
    name: "Haute Couture",
    description:
      "A breathtaking fusion of universe, soul, and sustainable luxury. Each piece is a story, handwoven with cosmic inspiration and artisanal mastery.",
    image: "/placeholder-haute-couture.jpg",
  },
  {
    name: "Textiles & Weaves",
    description:
      "Timeless fabrics crafted with care, blending heritage techniques and modern design. Every thread tells a story of connection and artistry.",
    image: "/placeholder-textiles.jpg",
  },
  {
    name: "Home & Decor",
    description:
      "Earthy, handcrafted, and sustainable creations for harmonious living. Our decor pieces bring the spirit of SATHA into every home.",
    image: "/placeholder-home-decor.jpg",
  },
  {
    name: "Event Design",
    description:
      "Celebrating life’s moments with thoughtful, artful event design. We weave together love, laughter, and new beginnings.",
    image: "/placeholder-event-design.jpg",
  },
];

export default function ProductsPage() {
  return (
    <main className="max-w-5xl mx-auto py-16 px-4">
      <h1 className="font-heading text-3xl mb-8 text-center">Product Story</h1>
      <div className="grid gap-10 md:grid-cols-2">
        {products.map((product) => (
          <div key={product.name} className="rounded-xl bg-beige border border-navy/10 shadow p-6 flex flex-col items-center hover:shadow-lg transition-shadow">
            <div className="w-full h-48 bg-sage/30 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
              {/* Placeholder image */}
              <span className="text-5xl text-sage/60">🧵</span>
            </div>
            <h2 className="font-heading text-xl text-navy mb-1">{product.name}</h2>
            <p className="font-body text-navy/80 text-base text-center">{product.description}</p>
          </div>
        ))}
      </div>
      {/* Brochure/Download Placeholder */}
      <div className="text-center mt-12">
        <a
          href="#"
          className="inline-block px-8 py-3 rounded-full bg-accent text-navy font-heading text-lg shadow hover:bg-coral transition-colors cursor-not-allowed opacity-60"
          tabIndex={-1}
          aria-disabled="true"
        >
          Download Brochure (Coming Soon)
        </a>
      </div>
    </main>
  );
} 