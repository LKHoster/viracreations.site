import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { StarRating } from "@/components/site/StarRating";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface FeedbackItem {
  id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  user_id: string;
  profiles?: { username: string; display_name: string | null; avatar_url: string | null } | null;
}

const Feedback = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data: fb } = await supabase.from("feedback").select("*").order("created_at", { ascending: false }).limit(100);
    if (!fb) return setItems([]);
    const ids = [...new Set(fb.map((f) => f.user_id))];
    const { data: profs } = await supabase.from("profiles").select("user_id, username, display_name, avatar_url").in("user_id", ids);
    const map = new Map(profs?.map((p) => [p.user_id, p]) || []);
    setItems(fb.map((f) => ({ ...f, profiles: map.get(f.user_id) as any })));
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!user) return toast.error("Please log in to leave feedback");
    setBusy(true);
    const { error } = await supabase.from("feedback").insert({ user_id: user.id, rating, comment: comment.trim() || null });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Thank you!");
    setComment(""); setRating(5);
    load();
  };

  const avg = items.length ? (items.reduce((s, i) => s + i.rating, 0) / items.length).toFixed(1) : "—";

  return (
    <section className="container py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">Customer Feedback</p>
        <h1 className="font-display text-4xl md:text-5xl text-gold-gradient mt-3">What People Say</h1>
        <div className="mt-4 text-muted-foreground">
          Average rating: <span className="text-primary font-semibold">{avg}</span> ({items.length} reviews)
        </div>
      </div>

      <div className="max-w-2xl mx-auto border border-gold/40 rounded-2xl p-6 bg-card mb-10">
        <h2 className="font-display text-2xl mb-4">Leave a review</h2>
        {user ? (
          <>
            <div className="mb-4"><StarRating value={rating} onChange={setRating} size={28} /></div>
            <textarea
              value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500}
              placeholder="Tell us about your experience..."
              className="w-full bg-input text-foreground border border-gold/40 rounded-lg px-4 py-3 outline-none focus:border-primary min-h-24"
            />
            <button onClick={submit} disabled={busy} className="mt-3 inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-gold disabled:opacity-60">
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} Submit
            </button>
          </>
        ) : (
          <p className="text-muted-foreground">
            <Link to="/auth" className="text-primary hover:underline">Log in</Link> to leave a review.
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {items.map((f) => (
          <div key={f.id} className="border border-gold/30 rounded-xl p-5 bg-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary border border-gold/30 flex items-center justify-center">
                {f.profiles?.avatar_url ? <img src={f.profiles.avatar_url} alt="" className="w-full h-full object-cover" /> : <span>👤</span>}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{f.profiles?.display_name || f.profiles?.username || "User"}</p>
                <StarRating value={f.rating} size={14} />
              </div>
            </div>
            {f.comment && <p className="text-sm text-muted-foreground">{f.comment}</p>}
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-muted-foreground col-span-full py-8">No reviews yet. Be the first!</p>}
      </div>
    </section>
  );
};

export default Feedback;