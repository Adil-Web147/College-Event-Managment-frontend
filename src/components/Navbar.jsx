import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  const getNavLinkClass = ({ isActive }) => {
    return isActive
      ? "text-cyan-400 dark:text-[#00f0ff] border-b-2 border-[#00f0ff] pb-1 font-bold font-headline text-sm transition-colors"
      : "text-slate-300 dark:text-[#d9e2fe] hover:text-cyan-300 transition-colors font-headline text-sm pb-1 font-medium";
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900/70 dark:bg-[#091327]/70 backdrop-blur-xl border-b border-white/10 dark:border-[#00f0ff]/10 shadow-[0_0_20px_rgba(0,240,255,0.05)] text-left">
      <div className="grid grid-cols-3 items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-cyan-400 dark:text-[#00f0ff] uppercase font-headline">NeoCol Events</Link>
        </div>
        
        <nav className="hidden md:flex gap-6 items-center justify-center">
          <NavLink className={getNavLinkClass} to="/" end>Home</NavLink>
          <NavLink className={getNavLinkClass} to="/events">Events</NavLink>
          <NavLink className={getNavLinkClass} to="/create">Create Event</NavLink>
          <NavLink className={getNavLinkClass} to="/dashboard">Dashboard</NavLink>
          <NavLink className={getNavLinkClass} to="/login">Profile</NavLink>
        </nav>

        <div className="flex items-center justify-end gap-4">
          <button className="material-symbols-outlined text-slate-300 hover:bg-white/5 dark:hover:bg-[#00f0ff]/5 p-2 rounded-md transition-all duration-300">notifications</button>
          <div className="w-10 h-10 rounded-full border border-primary-container/30 overflow-hidden bg-surface-container-high">
            <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5bjZyeo-HEh_X1LYBxhhBdc6G7Ou1DEMn_LHlHw-cVYNkTD1mQ9Yj6zKZxoxGAA0aK91Znz1ieGTGZRBgItNXMhnBn8wPt4LCLxI07-Ut8b3nyNW0bR3X3DtV1MndCq5IrEUfbsKiQ0j7EBqqAWMoPVqAfLc6yP2Hm55yPJbVTdU6G9QAjLBFq7pXJS3OfyfUNYmA89ZqB086TMvbq4aKCjB6ufExnaarMVJJ2cNwy76f0NqwyCFVRq4nl09O_rHj4IG6m3TN0YA" />
          </div>
        </div>
      </div>
    </header>
  );
}
