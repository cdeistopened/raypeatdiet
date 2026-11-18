import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Home } from "@/pages/Home";
import { Recipes } from "@/pages/Recipes";
import { Detail } from "@/pages/Detail";
import { Book } from "@/pages/Book";
import { Merch } from "@/pages/Merch";
import { Methodology } from "@/pages/Methodology";
import { Sources } from "@/pages/Sources";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:id" element={<Detail />} />
            <Route path="/book" element={<Book />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/sources" element={<Sources />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
