import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 dark:bg-[#091327] w-full relative bottom-0 border-t border-white/5 dark:border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-12 py-16 gap-8 max-w-screen-2xl mx-auto">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="text-lg font-bold text-yellow-500 dark:text-[#FFD700] font-headline uppercase text-center md:text-left">Dr. VRK Women's College of Engineering and Technology</span>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-label tracking-widest uppercase">Empowering students through connection.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-10">
          <Link className="text-slate-500 dark:text-slate-400 hover:text-yellow-400 dark:hover:text-[#FFD700] transition-colors font-label text-xs tracking-widest uppercase hover:-translate-y-0.5" to="/">Quick Links</Link>
          <Link className="text-slate-500 dark:text-slate-400 hover:text-yellow-400 dark:hover:text-[#FFD700] transition-colors font-label text-xs tracking-widest uppercase hover:-translate-y-0.5" to="/">Privacy Policy</Link>
          <Link className="text-slate-500 dark:text-slate-400 hover:text-yellow-400 dark:hover:text-[#FFD700] transition-colors font-label text-xs tracking-widest uppercase hover:-translate-y-0.5" to="/">Terms of Service</Link>
          <Link className="text-slate-500 dark:text-slate-400 hover:text-yellow-400 dark:hover:text-[#FFD700] transition-colors font-label text-xs tracking-widest uppercase hover:-translate-y-0.5" to="/">Contact Support</Link>
        </nav>
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-4 mb-2">
            <button className="material-symbols-outlined text-slate-500 hover:text-primary-container transition-colors">hub</button>
            <button className="material-symbols-outlined text-slate-500 hover:text-primary-container transition-colors">share</button>
            <button className="material-symbols-outlined text-slate-500 hover:text-primary-container transition-colors">link</button>
          </div>
          <span className="text-slate-500 dark:text-slate-400 font-label text-xs tracking-widest uppercase">© 2026 Dr. VRK Women's College of Engineering and Technology</span>
        </div>
      </div>
    </footer>
  );
}
