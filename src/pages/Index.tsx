import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Wand2 } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import veLogo from "@/assets/ve-logo.png";
import { portfolio } from "@/lib/portfolio";
import { PortfolioCard } from "@/components/site/PortfolioCard";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { StarRating } from "@/components/site/StarRating";

const tiers = [
  { name: "Gaming Logos", price: "100 – 200", note: "Clan & profile identities" },
  { name: "Custom Social Logos", price: "150 – 300", note: "Tailored brand identity" },
  { name: "T-Shirt & Jersey", price: "350 – 400", note: "Esports & physical merch" },
];

const Index = () => {
  const featured = portfolio.slice(0, 6);
  const [reviews, setReviews] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data: fb } = await supabase.from("feedback").select("*").order("created_at", { ascending: false }).limit(3);
      if (!fb?.length) return;
      const ids = [...new Set(fb.map((f) => f.user_id))];
      const { data: profs } = await supabase.from("profiles").select("user_id, username, display_name, avatar_url").in("user_id", ids);
      const map = new Map(profs?.map((p) => [p.user_id, p]) || []);
      setReviews(fb.map((f) => ({ ...f, profile: map.get(f.user_id) })));
    })();
  }, []);
  const avg = reviews.length ? (reviews.reduce((s, i) => s + i.rating, 0) / reviews.length).toFixed(1) : null;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden grain">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/75 to-background" aria-hidden />
        <div className="container py-24 md:py-36 text-center">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Hello everyone,i am
          </p>
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-gold-gradient drop-shadow-[0_4px_30px_rgba(212,175,55,0.35)]">
            VIRA CREATIONS
          </h1>
          <p className="mt-6 text-lg md:text-xl text-foreground/85 max-w-2xl mx-auto">
            Type Your logo,Make your style
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/generator"
              className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground font-semibold px-7 py-3.5 rounded-full shadow-gold hover:opacity-95 transition"
            >
              <Wand2 className="w-4 h-4" /> Get Free
            </Link>
            <Link
              to="/examples"
              className="inline-flex items-center gap-2 border border-gold text-foreground/90 px-7 py-3.5 rounded-full hover:text-primary hover:border-primary transition"
            >
              Get Premium <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BRANDING */}
      <section className="container py-20 reveal">
        <div className="grid md:grid-cols-2 gap-10 items-center border border-gold/40 rounded-2xl p-8 md:p-12 bg-secondary/40 shadow-gold-soft">
          <div className="flex justify-center">
            <img src={veLogo} alt="Vira Editz logo" className="w-48 md:w-64 opacity-95 drop-shadow-[0_0_30px_rgba(212,175,55,0.25)]" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-primary mb-3">About</p>
            <h2 className="font-display text-3xl md:text-5xl text-gold-gradient">My identity</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Vira EditZz | Gaming Logo Specialist
-FF | PUBG | FiveM
-Fast Delivery | Pro Quality
-Msg now to level up your gaming identity!
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section className="container py-12 reveal">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Here Some</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2">Simple Examples I created</h2>
          </div>
          <Link to="/examples" className="text-primary hover:text-primary-glow inline-flex items-center gap-1 text-sm">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {featured.map((it) => (
            <PortfolioCard key={it.title} item={it} />
          ))}
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="container py-20 reveal">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Service Center</p>
          <h2 className="font-display text-3xl md:text-4xl mt-2">Pricing Highlights</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className="border border-gold/40 rounded-2xl p-7 bg-card hover-gold-glow">
              <p className="text-sm uppercase tracking-widest text-muted-foreground">{t.name}</p>
              <p className="font-display text-4xl text-gold-gradient mt-3">{t.price}<span className="text-base text-muted-foreground ml-1">LKR</span></p>
              <p className="text-sm text-muted-foreground mt-3">{t.note}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services" className="inline-flex items-center gap-2 border border-gold text-primary px-6 py-3 rounded-full hover:bg-gold-gradient hover:text-primary-foreground transition">
            See all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FEEDBACK TEASER */}
      <section className="container py-16 reveal">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Customer Love</p>
          <h2 className="font-display text-3xl md:text-4xl mt-2">What People Say</h2>
          {avg && <p className="text-muted-foreground mt-2">Average rating: <span className="text-primary font-semibold">{avg} ★</span></p>}
        </div>
        {reviews.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {reviews.map((r) => (
              <div key={r.id} className="border border-gold/30 rounded-xl p-5 bg-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary border border-gold/30 flex items-center justify-center">
                    {r.profile?.avatar_url ? <img src={r.profile.avatar_url} alt="" className="w-full h-full object-cover" /> : <span>👤</span>}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{r.profile?.display_name || r.profile?.username || "User"}</p>
                    <StarRating value={r.rating} size={14} />
                  </div>
                </div>
                {r.comment && <p className="text-sm text-muted-foreground line-clamp-3">{r.comment}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No reviews yet — be the first!</p>
        )}
        <div className="text-center mt-8">
          <Link to="/feedback" className="inline-flex items-center gap-2 border border-gold text-primary px-6 py-3 rounded-full hover:bg-gold-gradient hover:text-primary-foreground transition">
            View all & leave a review <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Index;
