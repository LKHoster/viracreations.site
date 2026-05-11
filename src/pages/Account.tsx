import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Loader2, LogOut, Upload } from "lucide-react";

const Account = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [displayName, setDisplayName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle().then(({ data }) => {
      if (data) {
        setProfile(data);
        setDisplayName(data.display_name || data.username || "");
        setWhatsapp(data.whatsapp || "");
      }
    });
  }, [user]);

  if (loading) return <div className="container py-20 text-center text-muted-foreground">Loading…</div>;
  if (!user) return <Navigate to="/auth" replace />;

  const save = async () => {
    setBusy(true);
    const { error } = await supabase.from("profiles").update({
      display_name: displayName, whatsapp,
    }).eq("user_id", user.id);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Saved!");
  };

  const uploadAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${user.id}/avatar.${ext}`;
      const { error: upErr } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
      if (upErr) throw upErr;
      const { data: { publicUrl } } = supabase.storage.from("avatars").getPublicUrl(path);
      const url = `${publicUrl}?t=${Date.now()}`;
      const { error } = await supabase.from("profiles").update({ avatar_url: url }).eq("user_id", user.id);
      if (error) throw error;
      setProfile({ ...profile, avatar_url: url });
      toast.success("Avatar updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="container py-16 max-w-2xl">
      <h1 className="font-display text-4xl text-gold-gradient mb-8">My Account</h1>
      <div className="border border-gold/40 rounded-2xl p-6 bg-card space-y-6">
        <div className="flex items-center gap-5">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/40 bg-secondary flex items-center justify-center text-3xl text-primary">
            {profile?.avatar_url ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" /> : "👤"}
          </div>
          <label className="cursor-pointer inline-flex items-center gap-2 border border-gold text-primary px-4 py-2 rounded-full hover:bg-gold-gradient hover:text-primary-foreground transition">
            <Upload className="w-4 h-4" /> Change photo
            <input type="file" accept="image/*" className="hidden" onChange={uploadAvatar} disabled={busy} />
          </label>
        </div>

        <Field label="Email" value={user.email || ""} disabled />
        <Field label="Username" value={profile?.username || ""} disabled />
        <Field label="Display Name" value={displayName} onChange={setDisplayName} />
        <Field label="WhatsApp" value={whatsapp} onChange={setWhatsapp} placeholder="+94..." />

        <div className="flex gap-3">
          <button onClick={save} disabled={busy} className="flex-1 inline-flex items-center justify-center gap-2 bg-gold-gradient text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-gold disabled:opacity-60">
            {busy && <Loader2 className="w-4 h-4 animate-spin" />} Save
          </button>
          <button onClick={async () => { await signOut(); navigate("/"); }} className="inline-flex items-center gap-2 border border-gold text-primary px-5 py-3 rounded-full hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition">
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, value, onChange, disabled, placeholder }: any) => (
  <div>
    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">{label}</label>
    <input
      value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined} disabled={disabled} placeholder={placeholder}
      className="w-full bg-input text-foreground border border-gold/40 rounded-lg px-4 py-2.5 outline-none focus:border-primary disabled:opacity-60"
    />
  </div>
);

export default Account;