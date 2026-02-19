import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "@/hooks/useCart";
import { AuthProvider } from "@/hooks/useAuth";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Tienda from "./pages/Tienda";
import Terapias from "./pages/Terapias";
import GuiaAngelical from "./pages/GuiaAngelical";
import GuiaAngelicalDetalle from "./pages/GuiaAngelicalDetalle";
import Escuela from "./pages/Escuela";
import ProximamenteCurso from "./pages/ProximamenteCurso";
import Retiros from "./pages/Retiros";
import Comunidad from "./pages/Comunidad";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminProductos from "./pages/admin/AdminProductos";
import AdminEscuela from "./pages/admin/AdminEscuela";
import AdminRetiros from "./pages/admin/AdminRetiros";
import AdminComunidad from "./pages/admin/AdminComunidad";
import AdminTerapias from "./pages/admin/AdminTerapias";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 min — avoid refetch on every navigation
      refetchOnWindowFocus: false,    // don't refetch when tab regains focus
      retry: 1,                       // retry once on failure, not 3 times
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/tienda" element={<Tienda />} />
              <Route path="/terapias" element={<Terapias />} />
              <Route path="/guia-angelical" element={<GuiaAngelical />} />
              <Route path="/guia-angelical/:slug" element={<GuiaAngelicalDetalle />} />
              <Route path="/escuela" element={<Escuela />} />
              <Route path="/escuela/proximamente" element={<ProximamenteCurso />} />
              <Route path="/retiros" element={<Retiros />} />
              <Route path="/comunidad" element={<Comunidad />} />

              {/* Admin */}
              <Route path="/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/productos" replace />} />
                <Route path="productos" element={<AdminProductos />} />
                <Route path="escuela" element={<AdminEscuela />} />
                <Route path="retiros" element={<AdminRetiros />} />
                <Route path="terapias" element={<AdminTerapias />} />
                <Route path="comunidad" element={<AdminComunidad />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
