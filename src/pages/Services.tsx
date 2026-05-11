import { MessageCircle } from "lucide-react";

const services = [
  { name: "Gaming Logos", price: "100 – 200", desc: "Clan identities & personal gaming profiles." },
  { name: "Custom Social Media Logos", price: "150 – 300", desc: "Brands needing a unique, tailored identity." },
  { name: "Gaming Posts (FF, PUBG)", price: "150 – 250", desc: "Tournament and milestone updates." },
  { name: "Thumbnails", price: "150 – 200", desc: "YouTube creators looking for high CTR." },
  { name: "Social Media Posts", price: "150 – 300", desc: "Engagement and promotional graphics." },
  { name: "T-Shirt & Jersey Designs", price: "350 – 400", desc: "Pro esports teams & physical merch." },
];

const WA = "https://wa.me/+94783810811?text=need+design";

const Services = () => (
  <section className="container py-16">
    <div className="text-center max-w-2xl mx-auto mb-12">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">Service Center</p>
      <h1 className="font-display text-4xl md:text-5xl text-gold-gradient mt-3">Pricing & Packages</h1>
      <p className="text-muted-foreground mt-4">
        Honest pricing in LKR. Every order is custom-crafted to fit your team or
        personal brand. Tap any tier to start a conversation on WhatsApp.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((s) => (
        <div key={s.name} className="relative border border-gold/40 rounded-2xl p-7 bg-card hover-gold-glow flex flex-col">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">{s.name}</p>
          <p className="font-display text-4xl text-gold-gradient mt-4">
            {s.price}
            <span className="text-base text-muted-foreground font-sans ml-2">LKR</span>
          </p>
          <p className="text-sm text-muted-foreground mt-3 flex-1">{s.desc}</p>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 bg-gold-gradient text-primary-foreground font-medium px-5 py-2.5 rounded-full hover:opacity-95 transition"
          >
            <MessageCircle className="w-4 h-4" /> Contact to Order
          </a>
        </div>
      ))}
    </div>

    <div className="mt-16 text-center border border-gold/40 rounded-2xl p-8 bg-secondary/40">
      <h2 className="font-display text-2xl md:text-3xl text-gold-gradient">Need something custom?</h2>
      <p className="text-muted-foreground mt-3">Bundle deals available for full team rebrands & tournament kits.</p>
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 border border-gold text-primary px-6 py-3 rounded-full hover:bg-gold-gradient hover:text-primary-foreground transition"
      >
        <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
      </a>
    </div>
  </section>
);

export default Services;
