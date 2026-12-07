import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

/**
 * Route table, shared by the browser (App) and the build-time prerender
 * (src/entry-server.tsx). Keep scripts/prerender.mjs and vercel.json in sync.
 * Redirects for removed pages also live in vercel.json (server side, 308).
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/team" element={<Navigate to="/about" replace />} />
        <Route path="/careers" element={<Navigate to="/about" replace />} />
        <Route
          path="/news/nvidia-inception"
          element={<Navigate to="/about" replace />}
        />
        <Route path="/fellowships" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
