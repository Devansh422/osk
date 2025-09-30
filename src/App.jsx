import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import CommunityPage from './pages/CommunityPage.jsx';
import MentorsPage from './pages/MentorsPage.jsx';
import ProgramsPage from './pages/ProgramsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ResourcesPage from './pages/ResourcesPage.jsx';
import NotFound from './pages/NotFound.jsx';
import Footer from './components/shared/Footer.jsx';
import './App.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const stored = localStorage.getItem('osk-theme');
    if (stored === 'dark' || stored === 'light') setTheme(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('theme-dark');
    } else {
      root.classList.remove('theme-dark');
    }
    localStorage.setItem('osk-theme', theme);
  }, [theme]);
  const linkBase = 'px-3 py-2 rounded-md text-sm font-medium';
  return (
    <header className="w-full sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-200">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 text-blue-700 font-extrabold text-lg" onClick={() => setOpen(false)}>
          OSK
        </NavLink>
        <button aria-label="Toggle menu" className="sm:hidden p-2 rounded-2 bordered" onClick={() => setOpen((v) => !v)}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div className="hidden sm:flex flex-wrap items-center gap-2">
          <NavLink to="/" end onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Home</NavLink>
          <NavLink to="/community" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Community</NavLink>
          <NavLink to="/mentors" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Mentors</NavLink>
          <NavLink to="/programs" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Programs</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>About</NavLink>
          <NavLink to="/resources" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Resources</NavLink>
          <button className="ml-2 px-3 py-2 rounded-2 bordered" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
        <a href="https://github.com/Open-Source-Kashmir" target="_blank" rel="noreferrer" className="hidden sm:inline-flex btn">GitHub</a>
      </nav>
      <div className={`${open ? 'block' : 'hidden'} sm:hidden border-t border-gray-200 bg-white`}> 
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2">
          <NavLink to="/" end onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Home</NavLink>
          <NavLink to="/community" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Community</NavLink>
          <NavLink to="/mentors" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Mentors</NavLink>
          <NavLink to="/programs" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Programs</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>About</NavLink>
          <NavLink to="/resources" onClick={() => setOpen(false)} className={({isActive}) => `${linkBase} ${isActive? 'bg-blue-100 text-blue-700':'text-gray-700 hover:bg-gray-100'}`}>Resources</NavLink>
          <button className={`${linkBase} bordered`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light' : 'Dark'} theme</button>
          <a href="https://github.com/Open-Source-Kashmir" target="_blank" rel="noreferrer" className={`btn text-center`}>GitHub</a>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/mentors" element={<MentorsPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
