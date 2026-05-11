import { useState } from "react";
import { portfolio, categories, type PortfolioCategory } from "@/lib/portfolio";
import { PortfolioCard } from "@/components/site/PortfolioCard";

const Examples = () => {
  const [active, setActive] = useState<"All" | PortfolioCategory>("All");
  const items = active === "All" ? portfolio : portfolio.filter((p) => p.category === active);

  return (
    <section className="container py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">Here Simple</p>
        <h1 className="font-display text-4xl md:text-5xl text-gold-gradient mt-3">My Designs</h1>
        <p className="text-muted-foreground mt-4">
          A curated archive of esports identities, tournament posters, character edits, and socialMedia
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 rounded-full text-sm border transition ${
              active === c
                ? "bg-gold-gradient text-primary-foreground border-transparent shadow-gold"
                : "border-gold/40 text-foreground/80 hover:text-primary hover:border-primary/60"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {items.map((it) => (
          <PortfolioCard key={it.title} item={it} />
        ))}
      </div>
    </section>
  );
};

export default Examples;
