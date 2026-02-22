const testimonials = [
  {
    name: "Artisan, Tamil Nadu",
    quote:
      "SATHA gave me the opportunity to share my craft with the world. Every piece I create feels like a part of a greater story.",
  },
  {
    name: "Customer, Kerala",
    quote:
      "Wearing SATHA feels like wearing a piece of the universe—thoughtful, beautiful, and full of meaning.",
  },
  {
    name: "Collaborator, Mumbai",
    quote:
      "Working with SATHA is a journey of creativity and connection. Their vision inspires everyone involved.",
  },
  {
    name: "Community Member",
    quote:
      "SATHA is more than a brand; it’s a movement that brings people together and celebrates our shared heritage.",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="font-heading text-3xl mb-8 text-center">Testimonials</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="rounded-xl bg-beige border border-navy/10 shadow p-6 flex flex-col gap-2 hover:shadow-lg transition-shadow"
          >
            <blockquote className="italic text-lg text-navy mb-2">“{t.quote}”</blockquote>
            <div className="text-sm font-heading text-accent">— {t.name}</div>
          </div>
        ))}
      </div>
      {/* Audio/Video Placeholder */}
      <div className="text-center mt-12">
        <div className="inline-block px-8 py-3 rounded-full bg-turquoise/20 text-navy font-heading text-lg shadow opacity-60 cursor-not-allowed">
          Audio/Video Testimonials (Coming Soon)
        </div>
      </div>
    </main>
  );
} 