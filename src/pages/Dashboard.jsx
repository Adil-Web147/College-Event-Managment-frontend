import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <>
      {/* Sidebar (Contextual Dashboard Rail) */}
      <aside className="fixed right-0 top-20 h-[calc(100vh-5rem)] w-80 bg-slate-900/40 backdrop-blur-lg border-l border-white/5 shadow-[-10px_0_30px_rgba(0,0,0,0.3)] hidden xl:flex flex-col p-6 gap-8 overflow-y-auto">
        <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low/50">
          <img alt="Adil's Avatar" className="w-12 h-12 rounded-full border-2 border-secondary-container/50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFlF6Ey8X57jjTVx2jFFnFjhfRv1glAA_qNt29ODV0x9AhAvxk6irjC3rpTS0A8wpirXWUbzI1iyxsWSYWj64lcz7h-kHjAzPabl-YwHUZ2QEAoaUnVo1bsFRKZTGaN3wetSy4TfiWX23vj9TlEZ5Ocs-4z20KiwsNd1l7GmpuIkbQWctgCXO2L15eH4n8eU9Th1T2-aD4H6vr48wbzWJz_oEIU5nhoRZG9w-JNG5Ax-eqiJRqEBq3QdSMvrLqDj_8Q9gBaLzuixk" />
          <div>
            <h4 className="font-headline font-bold text-on-surface">Owner</h4>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-secondary-fixed-dim">Elite Member</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          <Link className="flex items-center gap-4 p-3 rounded-lg bg-cyan-500/10 text-cyan-400 border-r-4 border-cyan-400 font-body text-sm font-medium uppercase tracking-widest transition-transform hover:translate-x-[-4px]" to="#">
            <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
            <span>Overview</span>
          </Link>
          <Link className="flex items-center gap-4 p-3 rounded-lg text-slate-400 hover:text-slate-100 hover:backdrop-brightness-125 font-body text-sm font-medium uppercase tracking-widest transition-transform hover:translate-x-[-4px]" to="#">
            <span className="material-symbols-outlined" data-icon="calendar_month">calendar_month</span>
            <span>Calendar</span>
          </Link>
          <Link className="flex items-center gap-4 p-3 rounded-lg text-slate-400 hover:text-slate-100 hover:backdrop-brightness-125 font-body text-sm font-medium uppercase tracking-widest transition-transform hover:translate-x-[-4px]" to="#">
            <span className="material-symbols-outlined" data-icon="history">history</span>
            <span>Activity</span>
          </Link>
          <Link className="flex items-center gap-4 p-3 rounded-lg text-slate-400 hover:text-slate-100 hover:backdrop-brightness-125 font-body text-sm font-medium uppercase tracking-widest transition-transform hover:translate-x-[-4px]" to="#">
            <span className="material-symbols-outlined" data-icon="event_available">event_available</span>
            <span>Registrations</span>
          </Link>
          <Link className="flex items-center gap-4 p-3 rounded-lg text-slate-400 hover:text-slate-100 hover:backdrop-brightness-125 font-body text-sm font-medium uppercase tracking-widest transition-transform hover:translate-x-[-4px]" to="#">
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
            <span>Settings</span>
          </Link>
        </nav>

        <div className="mt-4">
          <h3 className="font-headline text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-container-lowest/80 border border-white/5">
              <div className="text-[10px] text-cyan-400 font-bold mb-1">TOMORROW • 10:00 AM</div>
              <div className="text-sm font-headline font-semibold text-on-surface">Neo-Tech Symposium 2024</div>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-lowest/80 border border-white/5">
              <div className="text-[10px] text-slate-400 font-bold mb-1">SEP 12 • 02:00 PM</div>
              <div className="text-sm font-headline font-semibold text-on-surface">Web3 Development Workshop</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="pt-24 md:pt-28 pb-12 px-4 md:px-8 xl:pr-[22rem] min-h-screen">
        {/* Hero Welcome */}
        <header className="mb-12">
          <h1 className="text-5xl font-headline font-bold text-on-surface mb-2 tracking-tight">Welcome back, Owner!</h1>
          <p className="text-slate-400 text-lg">You have <span className="text-primary-container font-semibold">3 upcoming events</span> this week. Ready for more?</p>
        </header>

        {/* Stats Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Stat Block 1 */}
          <div className="glass-panel p-6 rounded-xl border border-primary-container/20 group hover:border-primary-container/50 transition-all duration-300 bg-surface-container-low/70">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary-container/10 rounded-lg text-primary-container">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>upcoming</span>
              </div>
              <span className="text-xs font-bold text-primary-container/60 uppercase tracking-tighter">+1 This Week</span>
            </div>
            <div className="text-4xl font-headline font-bold text-on-surface">03</div>
            <div className="text-slate-400 text-sm uppercase tracking-widest font-medium mt-1">Upcoming Events</div>
          </div>

          {/* Stat Block 2 */}
          <div className="glass-panel p-6 rounded-xl border border-secondary-container/10 group hover:border-secondary-container/40 transition-all duration-300 bg-surface-container-low/70">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-secondary-container/10 rounded-lg text-secondary-container">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
              </div>
              <span className="text-xs font-bold text-secondary-container/60 uppercase tracking-tighter">Total Active</span>
            </div>
            <div className="text-4xl font-headline font-bold text-on-surface">05</div>
            <div className="text-slate-400 text-sm uppercase tracking-widest font-medium mt-1">Registered</div>
          </div>

          {/* Stat Block 3 */}
          <div className="glass-panel p-6 rounded-xl border border-cyan-500/10 group hover:border-cyan-500/40 transition-all duration-300 bg-surface-container-low/70">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>campaign</span>
              </div>
              <span className="text-xs font-bold text-cyan-400/60 uppercase tracking-tighter">Active Hosts</span>
            </div>
            <div className="text-4xl font-headline font-bold text-on-surface">02</div>
            <div className="text-slate-400 text-sm uppercase tracking-widest font-medium mt-1">Hosted by You</div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Registered Events Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-headline font-bold flex items-center gap-3">
                <span className="w-2 h-8 bg-primary-container rounded-full"></span>
                My Registered Events
              </h2>
              <button className="text-primary-container text-sm font-bold uppercase tracking-widest hover:underline transition-all">View All</button>
            </div>

            <div className="space-y-6">
              {/* Event Card 1 */}
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex gap-6 hover:translate-y-[-4px] transition-transform duration-300 bg-surface-container-low/70">
                <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden border border-white/10">
                  <img alt="Tech Event" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8HybdaNg0SgffqB0Y8nn-NisgZP8iDrD1X9UodkkX1b6WtQzLd-sKc7cqN1D3l6lhfYsn_CbfaXGx-RKRSKqMxh2pqp35Bx4Ycter0SbDhfrDN6Qmt47Qy88TlypZENnhwIyFinETKsUAUT87weLbTYwdjujMkmwOO52Tg0HxMXgQvvg7GUR9RBzONKlnVj14AlNig3Z6OdGcHCwnifJo0TKJYEnXz1cvRymFAAAN8vBegCY8wEWfgdfgHQPHwu1hV-XxaFbp0yo" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-[10px] font-bold text-cyan-400">MAY 24</div>
                </div>
                <div className="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <h3 className="text-lg font-headline font-bold text-on-surface leading-tight mb-1">Neo-Tech Symposium 2024</h3>
                    <p className="text-slate-400 text-xs flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      Virtual Hub, Meta-Verse
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <img alt="Attending User" className="w-6 h-6 rounded-full border border-slate-900" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw7aoM70YdceC1xyzSBDZ6PvvPYfLIsoxOwe7zipZP-NSgR86EMKGcVcMEAZt2QbrXcXWroBfwKEEqrsxvWii3NyRmcmA42yozXKbyGhd5G-b_9W9llo4EHsmi4BVFLkANmaa1Gbp1EhxWZbNu6m_54R_ru5YKrRrLTWyePWwPPSN8uvqGkXhRk5bgikmZfo3qt9kgnaUdsR9_6u2NEghp18lo0u2-iG_lneq_AffkZACOjamqRctOR3dqGeejxEN3hmRlU088rdo" />
                      <img alt="Attending User" className="w-6 h-6 rounded-full border border-slate-900" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzjLqrGtZblgVtftApIkFT6DFIdDQaQu4lqaxhB_BEwzLyRyPGC1JPMY7VEpAQiWgCEkLZawzI5FGM4Sju0N5T6tOqUAWTM8K6dPtI-VE7STcnc9v-U-UvOAWvisHC6qkQNJmD3kl9CLpphCF_7u8UfQeAvpSwGeqqV5_5RvdeTN7QeabglikXZ_vLqdrkt8pstF-nRzjCfO7MEy0BdqDN7Ujcg9wOshRZ9p73mpJeRDNKA5ogryb9NCG5Con4EM0Xte2m_2lcqkc" />
                      <div className="w-6 h-6 rounded-full bg-surface-container-highest border border-slate-900 flex items-center justify-center text-[8px] font-bold text-primary">+42</div>
                    </div>
                    <button className="bg-primary-container/10 text-primary-container px-4 py-1.5 rounded-lg text-xs font-bold border border-primary-container/20 hover:bg-primary-container hover:text-on-primary transition-all uppercase tracking-widest">Manage</button>
                  </div>
                </div>
              </div>

              {/* Event Card 2 */}
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex gap-6 hover:translate-y-[-4px] transition-transform duration-300 bg-surface-container-low/70">
                <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden border border-white/10">
                  <img alt="Workshop" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcyTj6s6eBHqdrgk7-6GirxUEz4umKmFT8buRDwJuzC0JJO1UpDEWubS76mDIyjD3SeERYD2uEIn-PYJdoIIlmXhZ79xyDIKrdJLLNswmhYeEk9m4XqCrfmq9zehcmIwKFJYVJ2gJdrJlxNyXsvyRcDagPNQim0rrwqcinUMgiKwKbHhpTooXatpiUMu1C7TZSiCYFjyJ1hc-DCGNVNRjthSdgn77C7QWyCWu3RSfE63mMM24Or5iAyMiak6Wtbw5aJ9Uj8I-to2g" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-[10px] font-bold text-cyan-400">JUN 08</div>
                </div>
                <div className="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <h3 className="text-lg font-headline font-bold text-on-surface leading-tight mb-1">Web3 Dev Workshop</h3>
                    <p className="text-slate-400 text-xs flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      San Francisco, CA
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <img alt="Attending User" className="w-6 h-6 rounded-full border border-slate-900" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL3yuu7ofEu02X0_Chn3mwMu0EJynEQzYVK5Liks6m0MlsPEbC-was0EgGpeeS9YbhpVesNkPlhP8o0kBhiX_diOePL4t6nnsBZT26FTzA_F38qG34ttB_hoSwwfStbjDMudisbTzeGvTDBMiYwQEL0Am_xFFMQJTTFzb-6fi0JgbtXX516puVM50FRdwSA1BZLlmGcvN3YMoMNeGLK5FVNuMZIKT0o-Twd7ggi3Il3x7oOuw6tsPc8muRma3szCt-WAgMDrCl0WQ" />
                      <div className="w-6 h-6 rounded-full bg-surface-container-highest border border-slate-900 flex items-center justify-center text-[8px] font-bold text-primary">+12</div>
                    </div>
                    <button className="bg-primary-container/10 text-primary-container px-4 py-1.5 rounded-lg text-xs font-bold border border-primary-container/20 hover:bg-primary-container hover:text-on-primary transition-all uppercase tracking-widest">Manage</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Hosted Events Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-headline font-bold flex items-center gap-3">
                <span className="w-2 h-8 bg-secondary-container rounded-full"></span>
                My Hosted Events
              </h2>
              <Link className="bg-secondary-container/10 text-secondary-container px-4 py-2 rounded-lg text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-all flex items-center gap-2 uppercase tracking-widest" to="/create">
                <span className="material-symbols-outlined text-sm">add</span> New Event
              </Link>
            </div>

            <div className="space-y-6">
              {/* Hosted Event Card 1 */}
              <div className="bg-surface-container-low/40 p-5 rounded-xl border border-secondary-container/10 flex gap-6 hover:shadow-[0_0_30px_rgba(255,219,60,0.05)] transition-all duration-300">
                <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden border border-secondary-container/20">
                  <img alt="Hosted Event" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLxIFhfI0V2qeIRp1PrDeYO7GOgjWnPdF9kXJhPTvVOVS626DekU0XxCcAuHDHIa7YLqUoJu3craFIRQwTDz03blqLFnM_3AIS8uDqyUyL5wVJDOM0tbndIfsZxHcb3qrq-DxqhxCBLmwdLtWBvNj50GUZgxwsCAJcxAleoAJwAFH7hGUKF7XkcoZqZp1HbJYWDmWlgpOSHwJeyp8tEP4KyPikB9FnIda3me_e3QBJhkUiW1U3EN6al12nJY3cQEkqJ3-pxTP68uA" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute top-2 right-2 bg-secondary-container text-on-secondary-container text-[8px] font-bold px-2 py-0.5 rounded-full">ACTIVE</div>
                </div>
                <div className="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <h3 className="text-lg font-headline font-bold text-on-surface leading-tight mb-1">Deep Dive into AI Ethics</h3>
                    <div className="flex gap-4">
                      <p className="text-secondary-fixed-dim text-[10px] font-bold flex items-center gap-1 uppercase tracking-wider">
                        <span className="material-symbols-outlined text-xs">group</span> 124 Enrolled
                      </p>
                      <p className="text-slate-400 text-[10px] font-bold flex items-center gap-1 uppercase tracking-wider">
                        <span className="material-symbols-outlined text-xs">payments</span> $2,480 Rev
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex-grow bg-slate-900/60 border border-white/5 text-on-surface px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all uppercase tracking-widest">Analytics</button>
                    <button className="bg-secondary-container text-on-secondary-container px-6 py-2 rounded-lg text-xs font-bold hover:brightness-110 transition-all uppercase tracking-widest">Manage</button>
                  </div>
                </div>
              </div>

              {/* Hosted Event Card 2 */}
              <div className="bg-surface-container-low/40 p-5 rounded-xl border border-secondary-container/10 flex gap-6 hover:shadow-[0_0_30px_rgba(255,219,60,0.05)] transition-all duration-300">
                <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden border border-secondary-container/20">
                  <img alt="Team Sync" className="w-full h-full object-cover grayscale opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBM-cQMlTjG7t6utus-1H6LBeZuJm3gCofQem9gEqZYIKjS_k6BpiOBQ76Oo8BR8son78Icz38hkSGdXZZNr8Y0iLRwprZgfCszQ3kO4OBsTEzOyv6bYAEJ7FjltY35n8IuRRbInGIU7cxej67F6-YPPFsVBdoyvH2O_dxSGBEYpdA-nyAGCUJEjRUDzwxR2xEPCxq_XSxZFLXRgp6jcOWj6dpgYUUs5HrkhPE0IrCfxSlYsuUNviAnlCt-5Gn7ildoxe01wLqtKAQ" />
                  <div className="absolute inset-0 bg-slate-950/40"></div>
                  <div className="absolute top-2 right-2 bg-slate-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full">DRAFT</div>
                </div>
                <div className="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <h3 className="text-lg font-headline font-bold text-slate-500 leading-tight mb-1">Future of Decentralization</h3>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Last Edited: 2 hours ago</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="w-full bg-slate-900/60 border border-white/5 text-on-surface px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all uppercase tracking-widest">Continue Editing</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Recent Activity Feed (Mobile/Tablet Friendly) */}
        <section className="mt-16 xl:hidden">
          <h2 className="text-2xl font-headline font-bold mb-8">Recent Activity</h2>
          <div className="glass-panel text-left rounded-xl p-6 border border-white/5 space-y-6 bg-surface-container-low/70">
            <div className="flex gap-4">
              <div className="w-2 h-10 bg-primary-container rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-on-surface">You registered for <span className="text-primary-container">Quantum Computing 101</span></p>
                <p className="text-xs text-slate-500 mt-1">Today at 11:42 AM</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-2 h-10 bg-secondary-container rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-on-surface">New attendee for <span className="text-secondary-fixed-dim">AI Ethics Deep Dive</span></p>
                <p className="text-xs text-slate-500 mt-1">Today at 09:15 AM</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action for Quick Add (Only on mobile where rail is hidden) */}
      <Link className="fixed bottom-8 right-8 xl:hidden w-14 h-14 bg-primary-container text-on-primary-container rounded-full shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40" to="/create">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>
    </>
  );
}
