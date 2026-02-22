export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto py-16 px-4">
      <h1 className="font-heading text-3xl mb-8 text-center">Contact / Connect</h1>
      {/* Contact Form */}
      <section className="mb-10">
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          className="bg-beige border border-navy/10 rounded-xl shadow p-6 flex flex-col gap-4"
        >
          <input type="hidden" name="form-name" value="contact" />
          <label className="font-heading text-navy">
            Name
            <input
              type="text"
              name="name"
              required
              className="mt-1 block w-full rounded border border-navy/20 p-2 font-body"
            />
          </label>
          <label className="font-heading text-navy">
            Email
            <input
              type="email"
              name="email"
              required
              className="mt-1 block w-full rounded border border-navy/20 p-2 font-body"
            />
          </label>
          <label className="font-heading text-navy">
            Message
            <textarea
              name="message"
              rows={4}
              required
              className="mt-1 block w-full rounded border border-navy/20 p-2 font-body"
            />
          </label>
          <button
            type="submit"
            className="mt-2 px-6 py-2 rounded-full bg-navy text-beige font-heading hover:bg-turquoise transition-colors"
          >
            Send Message
          </button>
        </form>
      </section>
      {/* Contact Info & Social Links */}
      <section className="mb-10 text-center">
        <div className="mb-2 font-body text-navy">
          <span className="font-heading">Email:</span> <a href="mailto:hello@satha.com" className="text-turquoise hover:underline">hello@satha.com</a>
        </div>
        <div className="mb-2 font-body text-navy">
          <span className="font-heading">Phone:</span> <span className="text-turquoise">+91-XXXXXXXXXX</span>
        </div>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="text-navy hover:text-turquoise font-heading">Instagram</a>
          <a href="#" className="text-navy hover:text-turquoise font-heading">Pinterest</a>
          <a href="#" className="text-navy hover:text-turquoise font-heading">Facebook</a>
        </div>
      </section>
      {/* Newsletter Signup */}
      <section className="text-center">
        <form
          action="https://your-mailchimp-url.com" // Replace with real Mailchimp form action
          method="POST"
          className="flex flex-col items-center gap-2"
        >
          <input
            type="email"
            name="EMAIL"
            placeholder="Your email address"
            required
            className="rounded border border-navy/20 p-2 font-body w-64"
          />
          <button
            type="submit"
            className="px-6 py-2 rounded-full bg-accent text-navy font-heading hover:bg-coral transition-colors"
          >
            Subscribe to Newsletter
          </button>
        </form>
        <div className="text-xs text-navy/60 mt-2">(Newsletter signup coming soon)</div>
      </section>
    </main>
  );
} 