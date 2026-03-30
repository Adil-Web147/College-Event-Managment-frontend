import { Link } from 'react-router-dom';

export default function Events() {
  return (
    <main className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Hero Section */}
      <header className="relative mb-12 p-6 md:p-12 rounded-xl overflow-hidden glass-card border-none bg-gradient-to-br from-surface-container-low to-slate-950">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCK56UpruYM46W3nasAyp9A7TQNpuleb85J82klIKHJCWEdS4sx-5_cy4gdFD1QMjShOqA_cosIqD44xNtaN2xR8iqOOn7NCilKvvm9DNlakFLqLeuGfmXQp4ldtWXjr4XKb3hxXVcWJ7pWblOyHTW0oDH5RRKK4j80uKfStaNY2YIrE5OMWw4_tYJAa-2oUIvG0_I45ZaOOaMpBPfF2x5dZgkuw7GdCc5PihKTTm1QoU5OBUXWzwum1hLtA1ZAnJnn7r6G4hgkxSM')" }}></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
          <div className="max-w-2xl">
            <span className="text-secondary-fixed text-xs font-bold tracking-[0.2em] uppercase mb-2 block">Academic Nexus</span>
            <h1 className="text-5xl font-headline font-bold text-primary tracking-tight mb-4">Explore Campus Events</h1>
            <p className="text-slate-400 font-body text-lg leading-relaxed">Discover the next frontier of student life, from quantum computing seminars to midnight jazz sessions in the historic quad.</p>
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
                <img alt="Quantum Computing" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvfeUobp98VDxC_ASA289xmhtn7UkUMBjystf2jWiHfxFLCCAj-H26H1Nx1PAdWuSnfQB5DabmI2mSA0EuR9_sI5nsFWVI7lg5wNtfBOcD-oJNMSjPerdmATrHm8nSmDpkGkePdPdyMch_zRT4fSrXi8CnP_0LMlewZWPWuRuZm2ayfNDyZVH-208MFQeLwsHrUDW0eXmNQaAjHmz6Rq6cbGjM8I4c7Ky_5S_ycEu4_0qNLHt1Qf6GwjkZQsunQigTbE80NHtWPqQ" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Academic</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">The Alchemy of Quantum Computing</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Oct 24, 2024 • 18:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Aero-Astro Lab, Hall B</span>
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
                <img alt="Jazz Night" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKKM-WLXNP1nLLbgtXlqkVJNoQVHFUrYQfaQ2va6VeH5qeRP78fjbxQXEm32RkQ719iLoOACRBJKUq5KtCSBiSCL9CNmZQKipCDlm2TxvF3yJYZUVvZ1HdZFvtisOfhGy08TKYsjYPyOfEVRQ4auNmCl8jpUomtOUwgXyUgn8FEzd2ZUODBnNTn5CGb8nvb_6ycE_3JZ5ftMc2H8gwdPptLZ2bm3M2hFcqiMHkCsX-hgdGdM11dffNeKaaUCnnCtdCmtii4ZU0Jn0" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Social</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Midnight Jazz &amp; Blues</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Oct 26, 2024 • 22:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>The Velvet Lounge, Campus East</span>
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
                <img alt="Cyber Security" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCsTyoZo4HleezIEI255bvi3fYFlE8XFlCUUbEx0qwCkmVoJAt3Hsuz19CV3FDEs7pJV6oba6PKvU8Xj1Jy7EBhuZ9q3Zg5zgj5Qotn5BqNIhyWs8KPlbFcia0EPWlpsNdMr_BpRC_pp_4NN1VCuYVvTjtLSvZYKlypzbb28NEoGgAKKD3MQCv6-ElcpMQD1oEasa0xuVxNyrjDe4NhE-GQeVhITrFPwgGH6vnMGWXJ84Svk_zmumpzoAFkyQEW-hsIZJvqAshH1E" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Workshops</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Neural Network Defenses</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Nov 01, 2024 • 14:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Cyber Hub Annex</span>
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
                <img alt="Fine Arts" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8Rk3Du3o_p3Xo0-cH_ZsMaUhdwYhuV5SpUJIHkbubCKJMlUqbyA5VgHyzt-Bw2GgL3vkhkXu2rNyLzOBjIot0g2wpMa2jYFiC-7OzRtOeO4TyHDskeeeVu7qew_Q2StRTHc2zCPbaouYVAX71L4F11JM5iU_7h_OECZZ01mQJyo1cIhQspaBnxpL4Fn-0iAM17hYhjGHaVjDJEHds89h210fOKsookQsvEh6VIawunoupVcLH5rWzdfDVHpcCf82pvyl3Z3iEs1k" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Arts</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Neo-Classical Sculpting</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Nov 05, 2024 • 10:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Fine Arts Studio 4</span>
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
                <img alt="Sports" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbR390GmE-yiYmoyuuqECGeMJtKG_MnRaBbzt3dP0pwryQiC_TF2D3UgBZckof7o90kSPBsN3-cjmUz8f74dk9Ck4Nq5_aLbc-jrs_80_ONTynVfc1eQrhGW9Lr_v-4F_XhF36ENgpknl38VaQroI_DCYKUp0VcRjvAH4CJ2NspycXMjdF7wANsrtPC6EhThy_lma7muPOwoZuQDqG5Pix8eoXQczHYsucL1I3Ue1g5fXYoNiW-uMcv3ANGIY0hDqZZmuF-6T9HCc" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Sports</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">University Track Finals</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Oct 30, 2024 • 16:30</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Olympic Stadium, West Wing</span>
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
                <img alt="Seminar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDszwaZz9RYy3h6NbhNONCyp95rVkMBYc2IFKMBjdiibAiiaY7QuKcMb6vu60rvlJ_tSiMYIhcOuHHrZ_6Eh5pugBvndxAbvGskEayD6Xpm_WsgQiTQzu3FcEIqP10baL84UMOZWpEHYXN9xjtQ186gBmxtJCvB47rAYsimztdGiN6hfGD9tiHO9os-WOFNkG5jxOISKcBgcQcxJnWHWvBYGvjHWfisJ3cc1x9-NNvddS0tmn_aztOvptqxY3lDyt13ZJoLG3ruuEA" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">Academic</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">Bio-Ethical Robotics</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    <span>Nov 12, 2024 • 11:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Medical Science Center</span>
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
