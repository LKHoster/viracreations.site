import { useState } from "react";
import { Download, Loader2, Lock, Sparkles, Wand2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";

const mascots = [
  { id: "ninja-warrior", label: "Ninja Warrior", emoji: "🥷" },
  { id: "dragon", label: "Dragon", emoji: "🐉" },
  { id: "phoenix", label: "Phoenix", emoji: "🔥" },
  { id: "wolf", label: "Wolf", emoji: "🐺" },
  { id: "skull-knight", label: "Skull Knight", emoji: "💀" },
  { id: "eagle", label: "Eagle", emoji: "🦅" },
  { id: "lion", label: "Lion", emoji: "🦁" },
  { id: "samurai", label: "Samurai", emoji: "⚔️" },
];

const themes = [
  { id: "gold", label: "Gold" },
  { id: "red", label: "Red" },
  { id: "blue", label: "Blue" },
  { id: "cyan", label: "Cyan" },
  { id: "purple", label: "Purple" },
];

const styles = [
  { id: "esports-mascot", label: "Esports Mascot" },
  { id: "cinematic-3d", label: "Cinematic 3D" },
  { id: "minimal-emblem", label: "Minimal Emblem" },
  { id: "free-fire-style", label: "Free Fire Style" },
];

const Generator = () => {
  const { user, loading: authLoading } = useAuth();
  const [name, setName] = useState("VIRA BOY");
  const [mascot, setMascot] = useState(mascots[0].label);
  const [theme, setTheme] = useState("gold");
  const [style, setStyle] = useState("esports-mascot");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const generate = async () => {
    if (!user) return toast.error("Please log in to generate logos");
    if (!name.trim()) return toast.error("Please enter a name");
    setLoading(true);
    setImage(null);
    try {
      const { data, error } = await supabase.functions.invoke("generate-logo", {
        body: { name: name.trim().toUpperCase(), mascot, theme, style },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setImage(data.image);
      toast.success(typeof data?.remaining === "number" ? `Logo generated! ${data.remaining} left today.` : "Logo generated!");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Generation failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    if (!image) return;
    const a = document.createElement("a");
    a.href = image;
    a.download = `${name.toLowerCase().replace(/\s+/g, "-")}-vira-logo.png`;
    a.click();
  };

  return (
    <section className="container py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.35em] text-primary inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" /> Free Logo Generator
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-gold-gradient mt-3">Forge Your Logo</h1>
        <p className="text-muted-foreground mt-4">
          Pick a mascot, theme and style. Our engine composes a premium esports
          identity in seconds — yours to download, free.
        </p>
        <p className="text-xs text-muted-foreground mt-2">Account required · 2 logos per day</p>
      </div>

      {!authLoading && !user && (
        <div className="max-w-2xl mx-auto mb-8 border border-gold/40 rounded-2xl p-6 bg-card text-center">
          <Lock className="w-6 h-6 text-primary mx-auto mb-2" />
          <h2 className="font-display text-xl text-gold-gradient mb-2">Login Required</h2>
          <p className="text-sm text-muted-foreground mb-4">Create a free account to generate logos. Each account gets 2 logos per day.</p>
          <Link to="/auth" className="inline-flex items-center justify-center gap-2 bg-gold-gradient text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-gold">
            Login / Register
          </Link>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="border border-gold/40 rounded-2xl p-6 md:p-8 bg-card space-y-6">
          <div>
            <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={30}
              placeholder="e.g. VIRABOY"
              className="w-full bg-input text-foreground border border-gold/40 rounded-lg px-4 py-3 outline-none focus:border-primary transition"
            />
          </div>

          <div>
            <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-3">Mascot</label>
            <div className="grid grid-cols-4 gap-2">
              {mascots.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMascot(m.label)}
                  className={`p-3 rounded-lg border text-center transition ${
                    mascot === m.label
                      ? "border-primary bg-secondary shadow-gold-soft"
                      : "border-gold/30 hover:border-primary/60"
                  }`}
                >
                  <div className="text-2xl">{m.emoji}</div>
                  <div className="text-[10px] mt-1 text-muted-foreground">{m.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-3">Theme</label>
            <div className="flex flex-wrap gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`px-4 py-2 rounded-full text-sm border transition ${
                    theme === t.id
                      ? "bg-gold-gradient text-primary-foreground border-transparent"
                      : "border-gold/40 hover:border-primary/60"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm uppercase tracking-widest text-muted-foreground mb-3">Style</label>
            <div className="flex flex-wrap gap-2">
              {styles.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStyle(s.id)}
                  className={`px-4 py-2 rounded-full text-sm border transition ${
                    style === s.id
                      ? "bg-gold-gradient text-primary-foreground border-transparent"
                      : "border-gold/40 hover:border-primary/60"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generate}
            disabled={loading || !user}
            className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-primary-foreground font-semibold px-6 py-3.5 rounded-full shadow-gold disabled:opacity-60 transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            {loading ? "Forging your logo…" : user ? "Generate Logo" : "Login to Generate"}
          </button>
        </div>

        {/* Preview */}
        <div className="border border-gold/40 rounded-2xl p-6 md:p-8 bg-card flex flex-col">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Preview</p>
          <div className="flex-1 aspect-square rounded-xl border border-gold/30 bg-background/60 flex items-center justify-center overflow-hidden relative">
            {loading && (
              <div className="text-center text-muted-foreground">
                <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
                <p className="text-sm">Composing layers, rendering chrome…</p>
              </div>
            )}
            {!loading && image && (
              <img src={image} alt="Generated logo" className="w-full h-full object-cover" />
            )}
            {!loading && !image && (
              <div className="text-center text-muted-foreground p-8">
                <Sparkles className="w-8 h-8 text-primary mx-auto mb-3 opacity-70" />
                <p className="text-sm">Your logo will appear here.</p>
              </div>
            )}
          </div>
          <button
            onClick={download}
            disabled={!image}
            className="mt-5 inline-flex items-center justify-center gap-2 border border-gold text-primary px-6 py-3 rounded-full hover:bg-gold-gradient hover:text-primary-foreground disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary transition"
          >
            <Download className="w-4 h-4" /> Download PNG
          </button>
        </div>
      </div>
    </section>
  );
};

export default Generator;
