import { Link } from 'react-router-dom';

export default function Events() {
  return (
    <main className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Hero Section */}
      <header className="relative mb-12 p-6 md:p-12 rounded-xl overflow-hidden glass-card border-none bg-gradient-to-br from-surface-container-low to-slate-950">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url('/pic1.jpg')" }}></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
          <div className="max-w-2xl">
            <span className="text-secondary-fixed text-xs font-bold tracking-[0.2em] uppercase mb-2 block">Academic Nexus</span>
            <h1 className="text-5xl font-headline font-bold text-primary tracking-tight mb-4">Explore Campus Events</h1>
            <p className="text-slate-400 font-body text-lg leading-relaxed">Discover the next frontier of student life, from technical symposiums to cultural fests in our vibrant campus.</p>
          </div>
          <div className="hidden lg:block w-48 h-48 opacity-20 transform rotate-12">
            <span className="material-symbols-outlined text-[12rem] text-primary" style={{ fontVariationSettings: "'wght' 100" }}>hub</span>
          </div>
        </div>
      </header>

      {/* Filters Bar */}
      <section className="mb-12 flex flex-wrap items-center justify-between gap-4 p-2 sm:p-4 glass-card rounded-lg">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 flex-1">
          <div className="relative min-w-[140px] flex-1 sm:min-w-[200px]">
            <select className="appearance-none w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:ring-1 focus:ring-primary-container focus:border-primary-container outline-none">
              <option>All Categories</option>
              <option>Academic</option>
              <option>Social</option>
              <option>Sports</option>
              <option>Workshops</option>
              <option>Arts</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
          </div>
          <div className="relative min-w-[140px] flex-1 sm:min-w-[200px]">
            <input className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:ring-1 focus:ring-primary-container focus:border-primary-container outline-none" type="date" />
          </div>
          <div className="relative flex-1 min-w-full sm:min-w-[300px]">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary text-lg">search</span>
            <input className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-300 focus:ring-1 focus:ring-primary-container focus:border-primary-container outline-none placeholder-slate-600 transition-all" placeholder="Search by event title, speaker or venue..." type="text" />
          </div>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-primary text-sm font-bold rounded-lg transition-all border border-slate-700">
          <span className="material-symbols-outlined text-sm">tune</span>
          Refine
        </button>
      </section>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h3 className="font-headline text-secondary-fixed text-sm font-bold tracking-widest uppercase mb-6 border-b border-slate-800 pb-2">Popular Categories</h3>
            <nav className="space-y-2">
              <Link className="flex items-center justify-between group p-3 rounded-lg hover:bg-primary-container/5 transition-all" to="#">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">school</span>
                  <span className="text-slate-300 text-sm font-medium">Academic</span>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">24</span>
              </Link>
              <Link className="flex items-center justify-between group p-3 rounded-lg hover:bg-primary-container/5 transition-all" to="#">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">diversity_3</span>
                  <span className="text-slate-300 text-sm font-medium">Social</span>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">18</span>
              </Link>
              <Link className="flex items-center justify-between group p-3 rounded-lg hover:bg-primary-container/5 transition-all border border-primary-container/20 bg-primary-container/5" to="#">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">sports_basketball</span>
                  <span className="text-primary text-sm font-bold">Sports</span>
                </div>
                <span className="text-[10px] bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full">12</span>
              </Link>
              <Link className="flex items-center justify-between group p-3 rounded-lg hover:bg-primary-container/5 transition-all" to="#">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">construction</span>
                  <span className="text-slate-300 text-sm font-medium">Workshops</span>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">9</span>
              </Link>
              <Link className="flex items-center justify-between group p-3 rounded-lg hover:bg-primary-container/5 transition-all" to="#">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">palette</span>
                  <span className="text-slate-300 text-sm font-medium">Arts</span>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">15</span>
              </Link>
            </nav>
          </div>
          <div className="p-6 rounded-xl glass-card bg-gradient-to-br from-secondary-container/10 to-transparent border-secondary-container/20">
            <h4 className="text-secondary-fixed text-xs font-bold uppercase mb-2">University VIP</h4>
            <p className="text-slate-400 text-xs mb-4">Access exclusive front-row seating for all guest lecture series.</p>
            <button className="w-full py-2 bg-secondary-container text-on-secondary-container font-bold text-xs rounded uppercase tracking-wider hover:brightness-110 transition-all">Upgrade Now</button>
          </div>
        </aside>

        {/* Main Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="glass-card group flex flex-col rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300 border-primary-container/10 hover:border-primary-container/40">
              <div className="h-48 relative overflow-hidden">
                <img alt="Science Symposium" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/pic1.jpg" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Academic</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">National Science Symposium</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Oct 24, 2024 • 18:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Engineering Block, Hall A</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm text-primary">groups</span>
                    <span>142 attending</span>
                  </div>
                </div>
                <button className="mt-auto w-full py-3 bg-primary-container/10 hover:bg-primary-container text-primary hover:text-on-primary-container font-bold rounded-lg border border-primary-container/30 transition-all uppercase text-xs tracking-widest neon-glow-hover">Register</button>
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="glass-card group flex flex-col rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300 border-primary-container/10 hover:border-primary-container/40">
              <div className="h-48 relative overflow-hidden">
                <img alt="Cultural Night" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/pic2.jpg" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Social</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">College Cultural Night</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Oct 26, 2024 • 22:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Main Atrium, Central Campus</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm text-primary">groups</span>
                    <span>89 attending</span>
                  </div>
                </div>
                <button className="mt-auto w-full py-3 bg-primary-container/10 hover:bg-primary-container text-primary hover:text-on-primary-container font-bold rounded-lg border border-primary-container/30 transition-all uppercase text-xs tracking-widest neon-glow-hover">Register</button>
              </div>
            </div>
            
             {/* Card 3 */}
            <div className="glass-card group flex flex-col rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300 border-primary-container/10 hover:border-primary-container/40">
              <div className="h-48 relative overflow-hidden">
                <img alt="Workshop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/pic1.jpg" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Workshops</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">VLSI & Robotics Workshop</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Nov 01, 2024 • 14:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Innovation Lab Rack</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm text-primary">groups</span>
                    <span>210 attending</span>
                  </div>
                </div>
                <button className="mt-auto w-full py-3 bg-primary-container/10 hover:bg-primary-container text-primary hover:text-on-primary-container font-bold rounded-lg border border-primary-container/30 transition-all uppercase text-xs tracking-widest neon-glow-hover">Register</button>
              </div>
            </div>
            
             {/* Card 4 */}
            <div className="glass-card group flex flex-col rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300 border-primary-container/10 hover:border-primary-container/40">
              <div className="h-48 relative overflow-hidden">
                <img alt="Fine Arts" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/pic2.jpg" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Arts</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Fine Arts & Design Expo</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Nov 05, 2024 • 10:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>College Arts Studio</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm text-primary">groups</span>
                    <span>34 attending</span>
                  </div>
                </div>
                <button className="mt-auto w-full py-3 bg-primary-container/10 hover:bg-primary-container text-primary hover:text-on-primary-container font-bold rounded-lg border border-primary-container/30 transition-all uppercase text-xs tracking-widest neon-glow-hover">Register</button>
              </div>
            </div>
            
             {/* Card 5 */}
             <div className="glass-card group flex flex-col rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300 border-primary-container/10 hover:border-primary-container/40">
              <div className="h-48 relative overflow-hidden">
                <img alt="Sports" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/pic1.jpg" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Sports</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Annual Sports Meet</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Oct 30, 2024 • 16:30</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Main Campus Ground</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm text-primary">groups</span>
                    <span>540 attending</span>
                  </div>
                </div>
                <button className="mt-auto w-full py-3 bg-primary-container/10 hover:bg-primary-container text-primary hover:text-on-primary-container font-bold rounded-lg border border-primary-container/30 transition-all uppercase text-xs tracking-widest neon-glow-hover">Register</button>
              </div>
            </div>
            
             {/* Card 6 */}
            <div className="glass-card group flex flex-col rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300 border-primary-container/10 hover:border-primary-container/40">
              <div className="h-48 relative overflow-hidden">
                <img alt="Seminar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/pic2.jpg" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Academic</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Ethics in Technology Seminar</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Nov 12, 2024 • 11:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Seminar Hall</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm text-primary">groups</span>
                    <span>67 attending</span>
                  </div>
                </div>
                <button className="mt-auto w-full py-3 bg-primary-container/10 hover:bg-primary-container text-primary hover:text-on-primary-container font-bold rounded-lg border border-primary-container/30 transition-all uppercase text-xs tracking-widest neon-glow-hover">Register</button>
              </div>
            </div>
            
          </div>

          {/* Pagination */}
          <nav className="mt-16 flex justify-center items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-primary-container/10 text-slate-500 hover:text-primary transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary-container text-on-primary-container font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]">1</button>
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-800 transition-all">2</button>
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-800 transition-all">3</button>
            <span className="text-slate-600 mx-2">...</span>
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-800 transition-all">12</button>
            <button className="p-2 rounded-lg hover:bg-primary-container/10 text-slate-500 hover:text-primary transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </nav>
        </div>
      </div>
    </main>
  );
}
