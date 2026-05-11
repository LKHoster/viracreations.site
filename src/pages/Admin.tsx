import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { MessageCircle } from "lucide-react";

const Admin = () => {
  const { user, loading, isAdmin } = useAuth();
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    if (!isAdmin) return;
    supabase.from("profiles").select("*").order("created_at", { ascending: false }).then(({ data }) => setUsers(data || []));
  }, [isAdmin]);

  if (loading) return <div className="container py-20 text-center text-muted-foreground">Loading…</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return <div className="container py-20 text-center text-muted-foreground">Access denied.</div>;

  return (
    <section className="container py-16">
      <h1 className="font-display text-4xl text-gold-gradient mb-2">Admin Dashboard</h1>
      <p className="text-muted-foreground mb-8">{users.length} registered users</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {users.map((u) => (
          <div key={u.id} className="border border-gold/30 rounded-xl p-5 bg-card flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary border border-gold/30 flex items-center justify-center text-2xl">
              {u.avatar_url ? <img src={u.avatar_url} alt="" className="w-full h-full object-cover" /> : "👤"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{u.display_name || u.username}</p>
              <p className="text-xs text-muted-foreground truncate">@{u.username}</p>
              {u.whatsapp && (
                <a href={`https://wa.me/${u.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary-glow mt-1">
                  <MessageCircle className="w-3 h-3" /> {u.whatsapp}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Admin;