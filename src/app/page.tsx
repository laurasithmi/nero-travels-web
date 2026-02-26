import Image from "next/image";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Car Rental", href: "#fleet" },
  { label: "Wedding Cars", href: "#wedding" },
  { label: "Tours", href: "#tours" },
  { label: "Air Ticketing", href: "#ticketing" },
  { label: "Contact", href: "#contact" },
];

const services = [
  { title: "Airport Transfers", desc: "24/7 pickups & drop-offs from CMB with fast coordination.", img: "/services/airport.jpg" },
  { title: "Car Rental", desc: "Self-drive or chauffeur options across Sri Lanka.", img: "/services/rental.jpg" },
  { title: "Wedding Cars", desc: "Luxury arrivals with decoration add-ons (optional).", img: "/services/wedding.jpg" },
  { title: "Tours", desc: "Signature tours: Sigiriya, Ella, Kandy, Galle, Yala & more.", img: "/services/tours.jpg" },
  { title: "Air Ticketing", desc: "Local & international ticketing + travel assistance.", img: "/services/ticketing.jpg" },
  { title: "Corporate Travel", desc: "Reliable transport solutions for business needs.", img: "/services/corporate.jpg" },
];

const fleet = [
  { name: "Toyota Prius", meta: "Automatic • AC • 5 seats", img: "/vehicles/prius.jpg" },
  { name: "KDH / Hiace Van", meta: "Comfort • AC • 10–14 seats", img: "/vehicles/kdh.jpg" },
  { name: "Premium SUV / Jeep", meta: "VIP • Automatic • Spacious", img: "/vehicles/suv.jpg" },
];

const tours = [
  { name: "Sigiriya", meta: "Custom plan • Driver/guide option • Comfortable vehicles", img: "/tours/sigiriya.jpg" },
  { name: "Kandy", meta: "Custom plan • Driver/guide option • Comfortable vehicles", img: "/tours/kandy.jpg" },
  { name: "Ella", meta: "Custom plan • Driver/guide option • Comfortable vehicles", img: "/tours/ella.jpg" },
  { name: "Galle", meta: "Custom plan • Driver/guide option • Comfortable vehicles", img: "/tours/galle.jpg" },
  { name: "Yala", meta: "Custom plan • Driver/guide option • Comfortable vehicles", img: "/tours/yala.jpg" },
  { name: "Nuwara Eliya", meta: "Custom plan • Driver/guide option • Comfortable vehicles", img: "/tours/nuwaraeliya.jpg" },
];

const reviews = [
  { title: "Family Trip", text: "Very clean vehicle, on-time airport pickup, and polite driver. Smooth ride to Negombo.", stars: 5 },
  { title: "Couple Tour", text: "Booking was super easy on WhatsApp. Great suggestions for places in Kandy and Ella.", stars: 5 },
  { title: "Business Transfer", text: "Professional service and transparent pricing. Would book again.", stars: 5 },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/90 backdrop-blur">
      {children}
    </span>
  );
}

function SectionHeader({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="text-xs tracking-[0.3em] text-neutral-500">{kicker}</div>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 text-neutral-600">{subtitle}</p>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      {children}
    </div>
  );
}

function Button({ children, href, variant = "dark" }: { children: React.ReactNode; href: string; variant?: "dark" | "gold" | "ghost" }) {
  const cls =
    variant === "gold"
      ? "bg-[#F3B400] text-black hover:brightness-95"
      : variant === "ghost"
      ? "bg-white/10 text-white hover:bg-white/15 border border-white/15"
      : "bg-black text-white hover:bg-black/90";

  return (
    <a href={href} className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${cls}`}>
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Top bar */}
      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs">
          <div className="opacity-90">24/7 Support • Sri Lanka • Premium Service</div>
          <div className="flex items-center gap-4 opacity-90">
            <span>infonerotravels@gmail.com</span>
            <a className="underline underline-offset-2" href="#contact">WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl bg-black">
              {/* if you have a logo file, change src */}
              <Image src="/logo.png" alt="Nero" fill className="object-cover" />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">NERO TRAVELS</div>
              <div className="text-xs text-neutral-500">Luxury Transfers • Rentals • Tours</div>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm font-semibold text-neutral-800 md:flex">
            {navItems.map((i) => (
              <a key={i.href} href={i.href} className="hover:text-black">
                {i.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold hover:bg-neutral-50 sm:inline-flex">
              Contact
            </a>
            <a href="#contact" className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-black/90">
              Book Now
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[620px]">
          <Image
            src="/sigiriya.jpg"
            alt="Sri Lanka"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0">
            <div className="mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10">
              <div className="max-w-2xl">
                <div className="text-xs tracking-[0.3em] text-white/80">ROYAL COMFORT • SRI LANKA</div>
                <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
                  Travel Sri Lanka in <span className="text-[#F3B400]">Royal</span> Comfort
                </h1>
                <p className="mt-5 text-white/90">
                  Airport transfers • Self-drive rentals • Wedding cars • Tours • Air ticketing
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button href="#contact" variant="gold">Get Price / Book</Button>
                  <Button href="#contact" variant="ghost">WhatsApp Booking</Button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Pill>24/7 Support</Pill>
                  <Pill>Verified Drivers</Pill>
                  <Pill>Clean & Insured Vehicles</Pill>
                  <Pill>On-time Guarantee</Pill>
                </div>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {[
                  { t: "Airport Pickup", d: "CMB → Negombo, Colombo, Kandy, Galle" },
                  { t: "Self Drive Rental", d: "Flexible dates • Premium options" },
                  { t: "Wedding Cars", d: "Arrive like royalty • Add-on decor" },
                ].map((x) => (
                  <div key={x.t} className="rounded-3xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur">
                    <div className="font-extrabold">{x.t}</div>
                    <div className="mt-2 text-sm text-white/85">{x.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16">
        <SectionHeader kicker="SERVICES" title="Services" subtitle="Clean, reliable vehicles and premium support—built for comfort." />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {services.map((s) => (
            <Card key={s.title}>
              <div className="p-6">
                <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-black">
                  <Image src="/logo.png" alt="N" fill className="object-cover" />
                </div>
                <div className="mt-4 text-lg font-extrabold">{s.title}</div>
                <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-red-600">
                  Book this service <span>→</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Fleet */}
      <section id="fleet" className="bg-neutral-50 py-16">
        <SectionHeader kicker="VEHICLES" title="Featured Fleet" subtitle="Replace these with your real vehicle photos later (public/vehicles/…)." />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {fleet.map((v) => (
            <Card key={v.name}>
              <div className="relative h-56 overflow-hidden rounded-t-3xl bg-neutral-100">
                <Image src={v.img} alt={v.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="text-xl font-extrabold">{v.name}</div>
                <div className="mt-1 text-sm text-neutral-600">{v.meta}</div>
                <div className="mt-6 flex gap-3">
                  <a href="#contact" className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white">Book Now</a>
                  <a href="#contact" className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-semibold">Ask Price</a>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-6xl px-4 text-sm text-neutral-500">
          Later we’ll add filters (SUV/Van/Sedan), pricing, and an admin panel.
        </div>
      </section>

      {/* Wedding */}
      <section id="wedding" className="py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <div>
            <div className="text-xs tracking-[0.3em] text-neutral-500">SPECIAL DAY</div>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">Wedding Cars</h2>
            <p className="mt-4 text-neutral-600">
              Premium arrivals with optional decorations. Clean, elegant, and on-time.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-[#F3B400] px-6 py-3 text-sm font-bold text-black">Check Availability</a>
              <a href="#contact" className="rounded-full bg-black px-6 py-3 text-sm font-bold text-white">WhatsApp</a>
            </div>

            <div className="mt-6 text-sm text-neutral-500">
              Add-ons (optional): flowers • ribbons • red carpet • photo-stop route
            </div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-black to-neutral-800 p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
            <div className="text-sm font-extrabold tracking-wide text-[#F3B400]">ARRIVE LIKE ROYALTY</div>
            <p className="mt-4 text-white/85">
              We coordinate timing, pickup, and routes so your day runs smoothly.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs">Luxury Vehicles</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs">On-time</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs">Professional Drivers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tours */}
      <section id="tours" className="bg-neutral-50 py-16">
        <SectionHeader kicker="EXPLORE" title="Signature Tours" subtitle="Choose a destination and we’ll build the best route for your time and budget." />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {tours.map((t) => (
            <Card key={t.name}>
              <div className="p-6">
                <div className="text-xl font-extrabold">{t.name}</div>
                <div className="mt-2 text-sm text-neutral-600">{t.meta}</div>
                <div className="mt-6 flex gap-3">
                  <a href="#contact" className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white">Build My Tour</a>
                  <a href="#contact" className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-semibold">Get Price</a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Ticketing */}
      <section id="ticketing" className="py-16">
        <SectionHeader kicker="TRAVEL DESK" title="Air Ticketing" subtitle="Local & international ticketing with support and fast responses." />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {[
            { t: "International Flights", d: "Find the best routes and timing." },
            { t: "Domestic Flights", d: "Quick booking support within Sri Lanka." },
            { t: "Travel Support", d: "Advice, itinerary support, and updates." },
          ].map((x) => (
            <Card key={x.t}>
              <div className="p-6">
                <div className="text-xl font-extrabold">{x.t}</div>
                <div className="mt-2 text-sm text-neutral-600">{x.d}</div>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-red-600">
                  Request a Quote <span>→</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-neutral-50 py-16">
        <SectionHeader kicker="TRUSTED SERVICE" title="Reviews & Customer Love" subtitle="A premium experience with fast support and reliable vehicles." />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {reviews.map((r) => (
            <Card key={r.title}>
              <div className="p-6">
                <div className="flex gap-1 text-[#F3B400]">
                  {Array.from({ length: r.stars }).map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="mt-4 text-sm text-neutral-700">{r.text}</p>
                <div className="mt-6 font-extrabold">{r.title}</div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl justify-center px-4">
          <a href="#contact" className="rounded-full bg-black px-7 py-3 text-sm font-semibold text-white">
            Ask for a Quote on WhatsApp
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16">
        <SectionHeader kicker="CONTACT" title="Ready to Book?" subtitle="Message us on WhatsApp for instant confirmation." />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          <Card>
            <div className="p-6">
              <div className="text-lg font-extrabold">WhatsApp</div>
              <div className="mt-2 text-sm text-neutral-600">Fastest booking method.</div>
              <a href="#" className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white">Chat Now</a>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <div className="text-lg font-extrabold">Email</div>
              <div className="mt-2 text-sm text-neutral-600">infonerotravels@gmail.com</div>
              <a href="mailto:infonerotravels@gmail.com" className="mt-6 inline-flex rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold">
                Send Email
              </a>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <div className="text-lg font-extrabold">Hotline</div>
              <div className="mt-2 text-sm text-neutral-600">+94 70 000 0000</div>
              <a href="#contact" className="mt-6 inline-flex rounded-full bg-[#F3B400] px-6 py-3 text-sm font-extrabold text-black">
                Get Price
              </a>
            </div>
          </Card>
        </div>

        <div className="mx-auto mt-10 max-w-6xl px-4">
          <div className="rounded-[2rem] bg-gradient-to-br from-black to-neutral-900 p-10 text-white shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
            <div className="text-sm font-extrabold text-[#F3B400]">NERO TRAVELS</div>
            <div className="mt-2 text-white/80">Luxury Transfers • Rentals • Tours • Wedding Cars • Ticketing</div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-[#F3B400] px-7 py-3 text-sm font-extrabold text-black">Book Now</a>
              <a href="#contact" className="rounded-full bg-white/10 px-7 py-3 text-sm font-semibold text-white">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky WhatsApp */}
      <a
        href="#contact"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-black/90"
      >
        <span className="h-2 w-2 rounded-full bg-green-500" />
        WhatsApp
      </a>

      {/* Bottom-left logo bubble */}
      <div className="fixed bottom-6 left-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-black text-white shadow-lg">
        N
      </div>
    </div>
  );
}
{tours.map((t) => (
  <Card key={t.name}>
    <div className="relative h-44 overflow-hidden rounded-t-3xl bg-neutral-100">
      <Image src={t.img} alt={t.name} fill className="object-cover" />
    </div>
    <div className="p-6">
      <div className="text-xl font-extrabold">{t.name}</div>
      <div className="mt-2 text-sm text-neutral-600">{t.meta}</div>
      <div className="mt-6 flex gap-3">
        <a href="#contact" className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white">Build My Tour</a>
        <a href="#contact" className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-semibold">Get Price</a>
      </div>
    </div>
  </Card>
))}