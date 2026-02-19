import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { LogIn } from "lucide-react";

export default function AdminLogin() {
  //   const [email, setEmail] = useState("");
  //   const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, user, isAdmin } = useAuth();
  const navigate = useNavigate();

  // Once user is authenticated and admin status resolved, redirect
  useEffect(() => {
    if (user && isAdmin) {
      navigate("/admin", { replace: true });
    }
  }, [user, isAdmin, navigate]);



  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="bg-card rounded-2xl shadow-xl border border-border p-8">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <LogIn size={24} className="text-primary" />
            </div>
            <h1 className="font-serif text-2xl text-foreground">Panel Admin</h1>
            <p className="text-sm text-muted-foreground mt-1">ONE Somos Uno</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-secondary/20 p-4 rounded-xl text-center">
              <p className="text-sm text-foreground font-medium">Modo Demostración</p>
              <p className="text-xs text-muted-foreground mt-1">
                Acceso administrativo simplificado para la demo. No se requiere contraseña.
              </p>
            </div>

            {error && (
              <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-lg text-center">{error}</p>
            )}

            <button
              onClick={() => {
                setLoading(true);
                // Use hardcoded demo credentials matching mock-client
                signIn("admin@demo.com", "admin123").then(({ error }) => {
                  setLoading(false);
                  if (error) setError(error.message);
                });
              }}
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <LogIn size={18} />
              {loading ? "Entrando..." : "Entrar al Panel"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
