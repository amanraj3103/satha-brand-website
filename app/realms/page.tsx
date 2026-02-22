const realms = [
  {
    name: "SATHA THE ORIGIN",
    description:
      "The womb of creation. A beautiful exploration of heritage and roots, setting the foundation for the brand's universe.",
  },
  {
    name: "MOAI BY SATHA",
    description:
      "Timeless craftsmanship, where art meets soul. A vibrant celebration of cosmic connections and self-expression, showcasing the brand's innovative spirit.",
  },
  {
    name: "IKIGAI – THE JOURNEY OF SATHA",
    description:
      "Purposeful exploration, where heart meets horizon. An inspiring embodiment of life's journey, fashion, adventure, and friendship, highlighting the brand's emphasis on connection.",
  },
  {
    name: "BHOOMI BY SATHA",
    description:
      "Earthy connections, where roots meet wings. A wonderful home and decor brand emphasizing earthy, handcrafted, and sustainable products, reflecting the brand's commitment to harmony.",
  },
  {
    name: "INAIPPU BY SATHA",
    description:
      "Celebrating life's moments, where love meets laughter. A stunning event designing and planning category, celebrating connections and new beginnings, showcasing the brand's attention to detail.",
  },
  {
    name: "SATHA THE SOUL",
    description:
      "Inner wisdom's sanctuary. A breathtaking haute couture fashion brand connecting the universe, soul, and sustainable luxury, highlighting the brand's creativity.",
  },
  {
    name: "SATHA THE CORE",
    description:
      "The heartbeat of the brand. A remarkable NGO foundation focusing on connection, community, and empowerment, embodying the brand's heart and soul.",
  },
];

export default function RealmsPage() {
  return (
    <main className="max-w-5xl mx-auto py-16 px-4">
      <h1 className="font-heading text-3xl mb-8 text-center">Brand Realms</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {realms.map((realm) => (
          <div
            key={realm.name}
            className="rounded-xl bg-beige border border-navy/10 shadow p-6 flex flex-col gap-2 hover:shadow-lg transition-shadow"
          >
            <h2 className="font-heading text-xl text-navy mb-1">{realm.name}</h2>
            <p className="font-body text-navy/80 text-base">{realm.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
} 