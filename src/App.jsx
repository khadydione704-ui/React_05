import Accueil from './page/Acceuil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">

            {/* Nom de l'application */}
            <h1 className="text-xl font-bold text-emerald-400">
              MonApp
            </h1>

            {/* Liens de navigation */}
            <div className="flex gap-6 text-sm">
              <Link to="/" className="hover:text-emerald-400 transition">
                Accueil
              </Link>

              <Link to="/Catalogue" className="hover:text-emerald-400 transition">
                Catalogue
              </Link>

              <Link to="/Contact" className="hover:text-emerald-400 transition">
                Contact
              </Link>
            </div>

          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-5 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/Catalogue" element={<Catalogue />} />
            <Route path="/Contact" element={<Contact />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}
