import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-28 md:pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[calc(100vh-5rem)] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="University Campus" className="w-full h-full object-cover opacity-40 transition-opacity duration-1000" src="/pic1.jpg" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/10 border border-primary-container/20 text-primary-fixed-dim text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              Next Gen Campus Life
            </div> */}
            <h1 className=" font-headline text-6xl md:text-8xl font-bold tracking-tighter text-on-surface  leading-[0.9] text-glow">
              Discover, Manage <br />&amp; <span className="text-primary-container">Celebrate</span> College Events
            </h1>
            <p className="text-on-surface-variant text-xl max-w-xl mb-10 leading-relaxed">
              Seamless Event Management for Dr. VRK Women's College. Join the premier digital hub for academic summits, athletic galas, and student-led festivals.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/events" className="px-8 py-4 rounded-xl bg-gradient-to-br from-primary-container to-primary-fixed-dim text-on-primary font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,240,255,0.3)] flex items-center justify-center">
                Browse Events
              </Link>
              <Link to="/create" className="px-8 py-4 rounded-xl border-ghost glass-panel text-on-surface font-bold text-lg hover:bg-surface-container-high transition-colors flex items-center justify-center">
                Host Your Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section (Asymmetric) */}
      <section className="py-12 md:py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1 glass-panel p-8 rounded-xl border-ghost">
            <div className="text-4xl font-headline font-bold text-secondary-container mb-2">150+</div>
            <div className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Monthly Events</div>
          </div>
          <div className="md:col-span-1 glass-panel p-8 rounded-xl border-ghost">
            <div className="text-4xl font-headline font-bold text-primary-container mb-2">12K+</div>
            <div className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Active Students</div>
          </div>
          <div className="md:col-span-2 relative overflow-hidden rounded-xl border-ghost bg-surface-container-low p-8 flex items-center justify-between">
            <div className="relative z-10">
              <div className="text-4xl font-headline font-bold text-on-surface mb-2">24</div>
              <div className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Global Venues</div>
            </div>
            <div className="absolute right-[-20px] top-[-20px] opacity-10">
              <span className="material-symbols-outlined text-[120px] text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>domain</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Carousel (Horizontal Scroll Pattern) */}
      <section className="py-12 bg-surface-container-lowest overflow-hidden">
        <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
          <div>
            <h2 className="font-headline text-4xl font-bold text-on-surface">Featured Slates</h2>
            <p className="text-on-surface-variant">The most anticipated gatherings this semester.</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full border-ghost hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-2 rounded-full border-ghost hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="flex gap-8 overflow-x-auto px-6 pb-12 snap-x no-scrollbar">
          {/* Carousel Item 1 */}
          <div className="min-w-[280px] md:min-w-[400px] aspect-[4/5] relative rounded-xl overflow-hidden snap-center group">
            <img alt="Jazz Night" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/pic2.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
            <div className="absolute bottom-0 left-0 w-full p-8">
              <span className="px-3 py-1 rounded-full bg-secondary-container/90 text-on-secondary-container text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">VIP Access</span>
              <h3 className="text-3xl font-headline font-bold text-white mb-2">College Cultural Night</h3>
              <p className="text-white/70 text-sm mb-6">Central Quad • Nov 24, 2026</p>
              <button className="w-full py-3 glass-panel text-white font-bold rounded-lg border-white/20 hover:bg-white/10 transition-colors">View Details</button>
            </div>
          </div>
          {/* Carousel Item 2 */}
          <div className="min-w-[280px] md:min-w-[400px] aspect-[4/5] relative rounded-xl overflow-hidden snap-center group">
            <img alt="Tech Summit" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/pic1.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
            <div className="absolute bottom-0 left-0 w-full p-8">
              <span className="px-3 py-1 rounded-full bg-primary-container/90 text-on-primary-container text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Academic</span>
              <h3 className="text-3xl font-headline font-bold text-white mb-2">VRK Tech Vision 2026</h3>
              <p className="text-white/70 text-sm mb-6">College Auditorium • Dec 02, 2026</p>
              <button className="w-full py-3 glass-panel text-white font-bold rounded-lg border-white/20 hover:bg-white/10 transition-colors">View Details</button>
            </div>
          </div>
          {/* Carousel Item 3 */}
          <div className="min-w-[280px] md:min-w-[400px] aspect-[4/5] relative rounded-xl overflow-hidden snap-center group">
            <img alt="Summer Fest" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/pic2.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
            <div className="absolute bottom-0 left-0 w-full p-8">
              <span className="px-3 py-1 rounded-full bg-primary-container/90 text-on-primary-container text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Social</span>
              <h3 className="text-3xl font-headline font-bold text-white mb-2">Annual Vasantotsav Fest</h3>
              <p className="text-white/70 text-sm mb-6">College Gardens • Dec 15, 2026</p>
              <button className="w-full py-3 glass-panel text-white font-bold rounded-lg border-white/20 hover:bg-white/10 transition-colors">View Details</button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Grid (Bento Style) */}
      <section className="py-12 md:py-24 container mx-auto px-6">
        <h2 className="font-headline text-4xl font-bold text-on-surface mb-12 text-center">Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Event Card 1 */}
          <div className="md:col-span-2 group relative rounded-xl border-ghost glass-panel overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)] hover:border-primary-container/30">
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 overflow-hidden">
                <img alt="Science Gala" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="/pic1.jpg" />
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-primary-container text-xs font-bold tracking-widest uppercase">Dec 20, 2025</span>
                    <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-sm">group</span> 450+
                    </div>
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">National Science Symposium</h3>
                  <p className="text-on-surface-variant text-sm line-clamp-3 mb-6">A deep dive into the next century of engineering with distinguished professors and industry leaders.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-fixed-dim">location_on</span>
                  <span className="text-on-surface-variant text-sm">Main Engineering Block</span>
                </div>
              </div>
            </div>
          </div>
          {/* Event Card 2 */}
          <div className="group relative rounded-xl border-ghost glass-panel overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)] hover:border-primary-container/30">
            <div className="aspect-video overflow-hidden">
              <img alt="Art Exhibition" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="/pic2.jpg" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-secondary-container text-xs font-bold tracking-widest uppercase">Dec 22, 2025</span>
                <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                  <span className="material-symbols-outlined text-sm">group</span> 120
                </div>
              </div>
              <h3 className="text-xl font-headline font-bold text-on-surface mb-2">Arts & Exhibition Day</h3>
              <p className="text-on-surface-variant text-sm mb-6">Annual exhibition showcasing student masterpieces and cultural heritage.</p>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-fixed-dim">location_on</span>
                <span className="text-on-surface-variant text-sm">College Atrium</span>
              </div>
            </div>
          </div>
          {/* Event Card 3 */}
          <div className="group relative rounded-xl border-ghost glass-panel overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)] hover:border-primary-container/30">
            <div className="aspect-video overflow-hidden">
              <img alt="Sports Event" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="/pic1.jpg" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-primary-container text-xs font-bold tracking-widest uppercase">Jan 05, 2026</span>
                <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                  <span className="material-symbols-outlined text-sm">group</span> 1.5K
                </div>
              </div>
              <h3 className="text-xl font-headline font-bold text-on-surface mb-2">College Varsity Finals</h3>
              <p className="text-on-surface-variant text-sm mb-6">The ultimate championship showdown in the University Arena.</p>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-fixed-dim">location_on</span>
                <span className="text-on-surface-variant text-sm">College Sports Center</span>
              </div>
            </div>
          </div>
          {/* Event Card 4 */}
          <div className="md:col-span-2 group relative rounded-xl border-ghost glass-panel overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)] hover:border-primary-container/30">
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 overflow-hidden">
                <img alt="Annual Day" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="/pic2.jpg" />
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-secondary-container text-xs font-bold tracking-widest uppercase">Jan 12, 2026</span>
                    <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-sm">group</span> 800+
                    </div>
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">Annual Day Celebration</h3>
                  <p className="text-on-surface-variant text-sm mb-6">A grand evening of performances and awards ceremony to celebrate college achievements.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-fixed-dim">location_on</span>
                  <span className="text-on-surface-variant text-sm">Main Seminar Hall</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-24 bg-surface-container-low">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-headline text-4xl font-bold text-on-surface mb-4">Our Voices</h2>
            <p className="text-on-surface-variant">Hear from the community that drives our events forward.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quote 1 */}
            <div className="glass-panel p-8 rounded-xl border-ghost relative">
              <span className="material-symbols-outlined text-primary-container/20 text-6xl absolute top-4 right-8">format_quote</span>
              <p className="text-on-surface-variant italic mb-8 relative z-10">"The seamless ticket management system has transformed how we organize student society events. Everything is intuitive and looks incredible."</p>
              <div className="flex items-center gap-4">
                <img alt="Sarah" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNuNH-fmtc_c_g6XElGudUIeN9w9h_XK68eF5EChS7hhFpSSHH3F8H6dALSGGh9bt9tAuwS76Uyf6jScdc18QtvVPtPP0EfNL0HV5e_MnJsFJrYUhnwA_aA3m6cPByuLV5M-BH75zC0MuwkGhTPzcWfsuDEsHsYgImda7YZzShVbnVLzDZPPNsqy5Yd4c1UcEgXlEAVNtTvll2esuUpxh0O0cu3wh211xBr5OJKftopmqlYjd2czBuoemsS2JLZ5El3-sSIdryxfM" />
                <div>
                  <div className="font-bold text-on-surface">Sarah Chen</div>
                  <div className="text-xs text-secondary-container">President, Tech Society</div>
                </div>
              </div>
            </div>
            {/* Quote 2 */}
            <div className="glass-panel p-8 rounded-xl border-ghost relative">
              <span className="material-symbols-outlined text-primary-container/20 text-6xl absolute top-4 right-8">format_quote</span>
              <p className="text-on-surface-variant italic mb-8 relative z-10">"Managing the faculty symposiums used to be a nightmare. Our college event platform made the scheduling and attendance tracking effortless."</p>
              <div className="flex items-center gap-4">
                <img alt="Dr. James" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDboJoLCfAF8ayqlqqE7bZH9ht-l2rWrJqOg9KOJ3IfeBRqdEb86OeyxcshnUFkcDZuAhS0-2WmFACZSxREj_9nbr5Mi8bOUxCegbkgxyFpTZbsJmveTL5qQEBKyQ14vKAGDT67Ko88d1UTyHiJQym3fJjw48ilmxsCKkfMLX6w-8BZHcw4JLGBzI8nFbFcxg2XZ5gATjP-Tk-3F2ifzzh5eXprbjXsszD23WBNFhS-9pvpJYLLRcSQrlM9IeW-aJCnpUASV_NOkCc" />
                <div>
                  <div className="font-bold text-on-surface">Dr. James Miller</div>
                  <div className="text-xs text-secondary-container">Dean of Science</div>
                </div>
              </div>
            </div>
            {/* Quote 3 */}
            <div className="glass-panel p-8 rounded-xl border-ghost relative">
              <span className="material-symbols-outlined text-primary-container/20 text-6xl absolute top-4 right-8">format_quote</span>
              <p className="text-on-surface-variant italic mb-8 relative z-10">"The notifications keep me in the loop for all the best parties and summits. I haven't missed a single major event this semester!"</p>
              <div className="flex items-center gap-4">
                <img alt="Alex" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDen8VMNkMDkqOEAdLd_6X94-WlqVCpMltvrMbfu-dEbTo-EwOibPhoX97agSbljgroFr0g6Q5WNe_w2DvkEQfgCC0l12BJgvvvuerxQqZcaIfYxLjcvl6vJuefREWmhCFmvm3fC_fnQtSI4rxWJ4Mmxwd0VCdHCNG3ZNONAaTEehGm-LXvFlvM6yr-WkkODI2oV3Ki8hoBB2JNUzISovqohmElRT3V_ePODV9Ara7QwmvOB4q3Udly84UYvj3nBTTJU9dtlxO5-9E" />
                <div>
                  <div className="font-bold text-on-surface">Alex Rivera</div>
                  <div className="text-xs text-secondary-container">Sophomore Student</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-surface-container-high to-surface-container-lowest border-ghost p-12 md:p-20 text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-container/10 blur-[100px]"></div>
          <h2 className="font-headline text-5xl md:text-6xl font-bold text-on-surface mb-8 tracking-tighter">Ready to Make History?</h2>
          <p className="text-on-surface-variant text-xl max-w-2xl mx-auto mb-12">Whether you're looking to attend the next big summit or planning to host the festival of the year, our Platform is your launchpad.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/create" className="px-10 py-5 rounded-xl bg-primary-container text-on-primary font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center">Start Planning</Link>
            <Link to="/login" className="px-10 py-5 rounded-xl border-ghost glass-panel text-on-surface font-bold text-lg hover:bg-surface-container-high transition-colors flex items-center justify-center">Join the Network</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
