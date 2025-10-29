export default function Contact() {
  return (
    <section className="space-y-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold text-center">Get in Touch</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-2 border rounded-lg" />
        <input type="email" placeholder="Your Email" className="w-full p-2 border rounded-lg" />
        <textarea placeholder="Message" className="w-full p-2 border rounded-lg h-32" />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded-lg">
          Send Message
        </button>
      </form>
    </section>
  );
}
