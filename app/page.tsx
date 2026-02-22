import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-beige text-navy">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4 gap-6">
        <div className="flex flex-col items-center gap-2">
          {/* Placeholder logo */}
          <span className="text-6xl font-heading mb-2">∞</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-2">
            Everything is Connected
          </h1>
        </div>
        <p className="max-w-xl mx-auto text-lg font-body mb-4">
          SATHA is a clothing and lifestyle brand weaving connection, heritage, empowerment, and sustainable artistry into every thread.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Link href="/about" className="px-6 py-2 rounded-full bg-navy text-beige font-heading hover:bg-turquoise transition-colors">Satha The Origin</Link>
          <Link href="/realms" className="px-6 py-2 rounded-full bg-turquoise text-navy font-heading hover:bg-coral transition-colors">The Journey</Link>
          <Link href="/realms" className="px-6 py-2 rounded-full bg-coral text-navy font-heading hover:bg-yellow transition-colors">Collections</Link>
          <Link href="/values" className="px-6 py-2 rounded-full bg-yellow text-navy font-heading hover:bg-navy hover:text-beige transition-colors">Soul & Community</Link>
        </div>
      </section>

      {/* Featured Quote/Visual */}
      <section className="flex flex-col items-center justify-center text-center py-10 px-4 bg-sage/20">
        <blockquote className="max-w-2xl mx-auto text-xl italic font-body text-navy mb-2">
          “We believe in the cosmic harmony of all things — every thread, every story, every soul.”
        </blockquote>
        <figcaption className="text-base font-heading text-navy/70">— Salu & Thanima, Founders</figcaption>
      </section>

      {/* Smooth scroll to About/Values */}
      <section className="flex flex-col items-center justify-center py-12 px-4">
        <Link href="/about" className="inline-block px-8 py-3 rounded-full bg-accent text-navy font-heading text-lg shadow hover:bg-coral transition-colors">
          Learn more about SATHA
        </Link>
      </section>
    </div>
  );
}
