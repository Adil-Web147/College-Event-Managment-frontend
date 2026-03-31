import { NavLink, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getNavLinkClass = ({ isActive }) => {
    return isActive
      ? "text-cyan-400 dark:text-[#00f0ff] border-b-2 border-[#00f0ff] pb-1 font-bold font-headline text-sm transition-colors"
      : "text-slate-300 dark:text-[#d9e2fe] hover:text-cyan-300 transition-colors font-headline text-sm pb-1 font-medium";
  };

  const getMobileNavLinkClass = ({ isActive }) => {
    return isActive
      ? "text-4xl font-black font-headline text-cyan-400 tracking-tighter"
      : "text-4xl font-bold font-headline text-slate-400 hover:text-white transition-colors tracking-tighter";
  };

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <div className="relative">
      <header className={`fixed top-0 w-full z-[1000] backdrop-blur-xl border-b border-white/10 dark:border-[#00f0ff]/10 shadow-[0_0_20px_rgba(0,240,255,0.05)] text-left transition-all duration-300 ${isMenuOpen ? 'bg-slate-950/95 border-transparent shadow-none' : 'bg-slate-900/80 dark:bg-[#091327]/80'}`}>
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 text-2xl font-bold tracking-tighter text-cyan-400 dark:text-[#00f0ff] uppercase font-headline relative z-[1001]" onClick={() => setIsMenuOpen(false)}>
              <img src="/logo.jpg" alt="Dr. VRK College Logo" className="h-10 w-10 object-contain" />
              <span>Dr. VRK Women's College</span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-6 items-center justify-center">
            <NavLink className={getNavLinkClass} to="/" end>Home</NavLink>
            <NavLink className={getNavLinkClass} to="/events">Events</NavLink>
            <NavLink className={getNavLinkClass} to="/create">Create Event</NavLink>
            <NavLink className={getNavLinkClass} to="/dashboard">Dashboard</NavLink>
            <NavLink className={getNavLinkClass} to="/login">Profile</NavLink>
          </nav>

          {/* Actions & Mobile Toggle */}
          <div className="flex items-center justify-end gap-4 relative z-[1001]">
            <button className="hidden sm:block material-symbols-outlined text-slate-300 hover:bg-white/5 dark:hover:bg-[#00f0ff]/5 p-2 rounded-md transition-all duration-300">notifications</button>
            <div className="hidden sm:block w-10 h-10 rounded-full border border-primary-container/30 overflow-hidden bg-surface-container-high">
              <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5bjZyeo-HEh_X1LYBxhhBdc6G7Ou1DEMn_LHlHw-cVYNkTD1mQ9Yj6zKZxoxGAA0aK91Znz1ieGTGZRBgItNXMhnBn8wPt4LCLxI07-Ut8b3nyNW0bR3X3DtV1MndCq5IrEUfbsKiQ0j7EBqqAWMoPVqAfLc6yP2Hm55yPJbVTdU6G9QAjLBFq7pXJS3OfyfUNYmA89ZqB086TMvbq4aKCjB6ufExnaarMVJJ2cNwy76f0NqwyCFVRq4nl09O_rHj4IG6m3TN0YA" />
            </div>
            
            {/* Mobile Toggle Button */}
            <button 
              className="md:hidden flex items-center justify-center p-2 text-cyan-400 hover:bg-white/10 rounded-md transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-3xl pointer-events-none">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[900] bg-[#091327] backdrop-blur-3xl md:hidden overflow-y-auto animate-in fade-in duration-300">
          <nav className="flex flex-col items-center justify-center min-h-screen gap-8 p-12 pt-32">
            <NavLink className={getMobileNavLinkClass} to="/" end onClick={() => setIsMenuOpen(false)}>Home</NavLink>
            <NavLink className={getMobileNavLinkClass} to="/events" onClick={() => setIsMenuOpen(false)}>Events</NavLink>
            <NavLink className={getMobileNavLinkClass} to="/create" onClick={() => setIsMenuOpen(false)}>Create</NavLink>
            <NavLink className={getMobileNavLinkClass} to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</NavLink>
            <NavLink className={getMobileNavLinkClass} to="/login" onClick={() => setIsMenuOpen(false)}>Profile</NavLink>
            
            <div className="mt-8 flex flex-col items-center gap-6">
                 <button className="material-symbols-outlined text-4xl text-slate-500 hover:text-white transition-colors">notifications</button>
                 <div className="w-16 h-16 rounded-full border-2 border-primary-container overflow-hidden">
                    <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5bjZyeo-HEh_X1LYBxhhBdc6G7Ou1DEMn_LHlHw-cVYNkTD1mQ9Yj6zKZxoxGAA0aK91Znz1ieGTGZRBgItNXMhnBn8wPt4LCLxI07-Ut8b3nyNW0bR3X3DtV1MndCq5IrEUfbsKiQ0j7EBqqAWMoPVqAfLc6yP2Hm55yPJbVTdU6G9QAjLBFq7pXJS3OfyfUNYmA89ZqB086TMvbq4aKCjB6ufExnaarMVJJ2cNwy76f0NqwyCFVRq4nl09O_rHj4IG6m3TN0YA" />
                 </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
