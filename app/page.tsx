import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HEADER */}
      <header className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-22 h-[100px] flex items-center justify-between">

          {/* Logo */}
          <Image
  src="/logo2.png"
  alt="Juan Pet Transport"
  width={320}
  height={100}
  priority
  className="w-auto h-50 md:h-90"
/>



          {/* Menu */}
<nav className="hidden md:flex items-center gap-13 text-[25px] font-semibold text-gray-1100 tracking-wide">
  <a
    href="#services"
    className="transition-colors hover:text-green-700"
  >
    Services
  </a>
  <a
    href="#about"
    className="transition-colors hover:text-green-700"
  >
    About
  </a>
  <a
    href="#contact"
    className="transition-colors hover:text-green-700"
  >
    Contact
  </a>
</nav>


          {/* Mobile button */}
          <a
            href="https://m.me/juanpettransport1"
            target="_blank"
            rel="noreferrer"
            className="md:hidden text-sm font-semibold text-green-700"
          >
            Message
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.jpg"
            alt="Pet transport hero background"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/40 via-sky-900/30 to-amber-900/10" />

        {/* Soft mist bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/85 to-transparent" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
    <div className="flex justify-center mb-6">
  
</div>





          <h1 className="text-5xl md:text-7xl font-bold text-white mt-2 mb-5 drop-shadow">
            Safe Pet Transport — Philippines & Worldwide
          </h1>

          <p className="text-lg md:text-xl font-bold text-white/111 mb-25">
            Moving your pet locally or abroad? We specialize in safe, reliable pet transport by land, sea, and air. 
            With family-level care from pickup to arrival, we prioritize comfort, safety, and professional handling—making every trip calm, secure, and worry-free from start to finish.
          </p>

          <div className="flex flex-col sm:flex-row gap-15 justify-center">
            <a
              href="https://m.me/juanpettransport1"
              target="_blank"
              rel="noreferrer"
              className="bg-green-700 text-white px-10 py-7 rounded-lg font-semibold hover:bg-green-800 transition shadow"
            >
              Send Us a Message
            </a>

            <a
              href="tel:+639662707817"
              className="bg-white/90 text-green-800 px-7 py-7 rounded-lg font-semibold hover:bg-white-800 transition shadow"
            >
              Call Us
            </a>
          </div>

          <p className="text-s text-white  /100 mt-8">
            Land • Sea • Air • Domestic & International Pet Relocation
          </p>
        </div>
      </section>

{/* ABOUT */}
<section id="about" className="py-16">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
    <div>
      <h2 className="text-3xl font-bold mb-4">About Juan Pet Transport</h2>
      <p className="text-gray-700 mb-4">
        We help fur parents move their pets safely and smoothly. Our priority is your pet’s comfort,
        safety, and stress-free travel — with clear guidance and updates from pickup to arrival.
      </p>

      <ul className="space-y-2 text-gray-700">
        <li>✅ Comfort-first handling</li>
        <li>✅ Clear travel guidance & requirements</li>
        <li>✅ Regular updates for fur parents</li>
        <li>✅ Safe & gentle handling</li>
        <li>✅ Real-time journey updates</li>
      </ul>
    </div>

    <div className="bg-gray-50 border rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-4">Quick info</h3>
      <div className="space-y-2 text-gray-700">
        <p><span className="font-semibold">Service:</span> Domestic & International Pet Transport</p>
        <p><span className="font-semibold">Modes:</span> Land, Sea, Air</p>
        <p><span className="font-semibold">Support:</span> Guidance • Booking • Coordination</p>
      </div>
    </div>
  </div>
</section>


      {/* SERVICES */}
<section id="services" className="bg-white py-16">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
      Services
    </h2>
    <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
      Choose the best travel option for your pet — we’ll handle the coordination end-to-end.
    </p>

    <div className="grid md:grid-cols-3 gap-8">
      {/* Card 1 */}
      <div className="bg-gray-50 border rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-3xl">
          🐾
        </div>
        <h3 className="text-xl font-semibold mb-2">Domestic Pet Transport</h3>
        <p className="text-gray-600">
          Safe, reliable transport anywhere in the Philippines — with comfort-first handling.
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-gray-50 border rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-sky-100 flex items-center justify-center text-3xl">
          ✈️
        </div>
        <h3 className="text-xl font-semibold mb-2">International Relocation</h3>
        <p className="text-gray-600">
          Complete coordination for global pet travel — documents, booking, and guidance.
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-gray-50 border rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl">
          🚚🚢✈️
        </div>
        <h3 className="text-xl font-semibold mb-2">Land • Sea • Air Options</h3>
        <p className="text-gray-600">
          Tailored transport by land, sea, or air — based on what’s safest for your pet.
        </p>
      </div>
    </div>
  </div>
</section>

    
          {/* CONTACT */}
      <section id="contact" className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            Want a quick quote or travel guidance? Message us and we’ll guide you step-by-step.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://m.me/juanpettransport1"
              target="_blank"
              rel="noreferrer"
              className="bg-green-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-800 transition shadow"
            >
              Message on Facebook
            </a>

            <a
              href="tel:+639662707817"
              className="bg-white border border-green-700 text-green-800 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition shadow"
            >
              Call +63 966 270 7817
            </a>
          </div>

          <p className="text-xs text-gray-600 mt-8">
            © {new Date().getFullYear()} Juan Pet Transport • Pets Treated Like Family
          </p>
        </div>
      </section>
    </main>
  );
}

