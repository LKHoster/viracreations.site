import type { PortfolioItem } from "@/lib/portfolio";

export const PortfolioCard = ({ item }: { item: PortfolioItem }) => (
  <figure className="group relative overflow-hidden rounded-xl border border-gold/40 bg-card hover-gold-glow">
    <img
      src={item.src}
      alt={item.title}
      loading="lazy"
      className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90" />
    <figcaption className="absolute bottom-0 left-0 right-0 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-primary/90">{item.category}</p>
      <p className="font-display text-lg text-foreground mt-1">{item.title}</p>
    </figcaption>
  </figure>
);
