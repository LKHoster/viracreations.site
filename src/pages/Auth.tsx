import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const Auth = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <div className="container py-20 text-center text-muted-foreground">Loading…</div>;
  if (user) return <Navigate to="/account" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "register") {
        if (!username.trim()) throw new Error("Username required");
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { username: username.trim(), whatsapp: whatsapp.trim() },
          },
        });
        if (error) throw error;
        toast.success("Account created!");
        navigate("/account");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
        navigate("/account");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="container py-16 max-w-md">
      <h1 className="font-display text-4xl text-gold-gradient text-center mb-8">
        {mode === "login" ? "Welcome Back" : "Join Vira"}
      </h1>
      <form onSubmit={submit} className="border border-gold/40 rounded-2xl p-6 bg-card space-y-4">
        {mode === "register" && (
          <>
            <Field label="Username" value={username} onChange={setUsername} required />
            <Field label="WhatsApp" value={whatsapp} onChange={setWhatsapp} placeholder="+94..." />
          </>
        )}
        <Field label="Email" type="email" value={email} onChange={setEmail} required />
        <Field label="Password" type="password" value={password} onChange={setPassword} required />
        <button disabled={busy} className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-gold disabled:opacity-60">
          {busy && <Loader2 className="w-4 h-4 animate-spin" />}
          {mode === "login" ? "Log In" : "Create Account"}
        </button>
        <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")} className="w-full text-sm text-muted-foreground hover:text-primary">
          {mode === "login" ? "No account? Register" : "Already have an account? Log in"}
        </button>
        <Link to="/" className="block text-center text-xs text-muted-foreground hover:text-primary">← Back home</Link>
      </form>
    </section>
  );
};

const Field = ({ label, value, onChange, type = "text", required, placeholder }: any) => (
  <div>
    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">{label}</label>
    <input
      type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required} placeholder={placeholder}
      className="w-full bg-input text-foreground border border-gold/40 rounded-lg px-4 py-2.5 outline-none focus:border-primary"
    />
  </div>
);

export default Auth;