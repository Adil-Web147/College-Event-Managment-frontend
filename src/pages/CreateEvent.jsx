export default function CreateEvent() {
  return (
    <main className="pt-24 md:pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Sticky Sidebar Progress / Quick Actions */}
      <aside className="lg:col-span-3 space-y-6 hidden lg:block">
        <div className="glass-panel rounded-xl p-6 border-l-4 border-l-primary-container">
          <h3 className="font-headline text-lg font-bold text-primary mb-4">Event Architect</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold">1</div>
              <div>
                <p className="text-sm font-bold text-on-surface">Foundations</p>
                <p className="text-xs text-outline">Title &amp; Concept</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full border border-outline text-outline flex items-center justify-center text-xs">2</div>
              <div>
                <p className="text-sm font-medium text-outline">Logistics</p>
                <p className="text-xs text-outline/60">Time &amp; Location</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full border border-outline text-outline flex items-center justify-center text-xs">3</div>
              <div>
                <p className="text-sm font-medium text-outline">Engagement</p>
                <p className="text-xs text-outline/60">Assets &amp; Tags</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 bg-secondary-container/5 rounded-xl border border-secondary-container/10">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-secondary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            <span className="font-headline text-sm font-bold text-secondary-fixed-dim uppercase tracking-wider">Premium Access</span>
          </div>
          <p className="text-xs text-on-surface/70 leading-relaxed">Featured events receive 3x more visibility in the university feed. Add high-res assets for better engagement.</p>
        </div>
      </aside>

      {/* Form Section */}
      <section className="lg:col-span-9 space-y-8">
        <header>
          <h1 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tight mb-2">Initiate <span className="text-primary-container">Neo-Event</span></h1>
          <p className="text-outline text-lg max-w-2xl">Deploy a new experiential node to the NeoCol University network. All events are subject to campus protocol.</p>
        </header>

        {/* Step 1: Foundations */}
        <div className="glass-panel rounded-xl overflow-hidden">
          <div className="px-8 py-4 border-b border-outline-variant/10 bg-white/5 flex items-center justify-between">
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-primary">01 // Foundations</h2>
            <span className="text-[10px] px-2 py-1 rounded bg-primary-container/20 text-primary-container border border-primary-container/30">DRAFTING</span>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Event Title</label>
              <input className="w-full bg-surface-container-lowest border-b border-outline/30 focus:border-primary-container focus:outline-none py-3 text-xl font-headline transition-all placeholder:text-outline/30" placeholder="e.g. Quantum Cryptography Symposium 2024" type="text" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Category</label>
                <div className="relative">
                  <select className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 px-4 appearance-none focus:ring-1 focus:ring-primary-container focus:outline-none text-on-surface">
                    <option>Academic Lecture</option>
                    <option>Tech Hackathon</option>
                    <option>Social Networking</option>
                    <option>Art Exhibition</option>
                    <option>Athletic Meet</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Capacity</label>
                <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 px-4 focus:ring-1 focus:ring-primary-container focus:outline-none text-on-surface" placeholder="Maximum attendees" type="number" />
              </div>
            </div>

             <div className="space-y-2">
                <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Description</label>
                <div className="border border-outline-variant/20 rounded-lg bg-surface-container-lowest overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 border-b border-outline-variant/10 bg-white/5">
                        <button className="p-1 hover:bg-white/10 rounded"><span className="material-symbols-outlined text-sm">format_bold</span></button>
                        <button className="p-1 hover:bg-white/10 rounded"><span className="material-symbols-outlined text-sm">format_italic</span></button>
                        <button className="p-1 hover:bg-white/10 rounded"><span className="material-symbols-outlined text-sm">format_list_bulleted</span></button>
                        <div className="w-px h-4 bg-outline-variant/30 mx-1"></div>
                         <button className="p-1 hover:bg-white/10 rounded"><span className="material-symbols-outlined text-sm">link</span></button>
                    </div>
                    <textarea className="w-full bg-transparent border-none focus:ring-0 p-4 text-on-surface-variant resize-none custom-scrollbar" placeholder="Describe the mission and objectives of this event..." rows="6"></textarea>
                </div>
            </div>
          </div>
        </div>

        {/* Step 2: Logistics */}
        <div className="glass-panel rounded-xl overflow-hidden">
          <div className="px-8 py-4 border-b border-outline-variant/10 bg-white/5">
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-primary">02 // Spatiotemporal Coordinates</h2>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Date</label>
                <div className="relative">
                  <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 px-10 focus:ring-1 focus:ring-primary-container focus:outline-none text-on-surface appearance-none" type="date" />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary-container">calendar_today</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Start Time</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 px-4 focus:ring-1 focus:ring-primary-container focus:outline-none text-on-surface" type="time" />
                </div>
                <div className="space-y-2">
                    <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">End Time</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 px-4 focus:ring-1 focus:ring-primary-container focus:outline-none text-on-surface" type="time" />
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Location Mapping</label>
                <div className="relative">
                  <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 px-10 focus:ring-1 focus:ring-primary-container focus:outline-none text-on-surface" placeholder="Search campus halls or off-site..." type="text" />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary-container">location_on</span>
                </div>
              </div>
              
              <div className="h-32 rounded-lg overflow-hidden border border-outline-variant/20">
                <img alt="Campus Map Preview" className="w-full h-full object-cover grayscale brightness-50 contrast-125" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHCGUfbN48L_DBVdVcf8ufof-2obibp-mUYStCkDFbEl-qRAqLAN0TA9YDtHEQx_w4cMplCzxWSMgv6pRZ3qzIeBE9TR5EkwEsnBClK-3l75gi20djIlt0m6peRcSHbP-O1q_fg84iBwU_x6RmjHDOqJsKjJJv0PRONJ9MULqq9ZJcRR3n1fWVQ1BON04spDnxgbhNawnWKoVTw4ikq8RRhaJZuTIHgoh3MP7EEYW8J_ODf3q0G_fggTit45p3eGqFcilyRMLd2O0" />
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Media & Tags */}
        <div className="glass-panel rounded-xl overflow-hidden">
             <div className="px-8 py-4 border-b border-outline-variant/10 bg-white/5">
                <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-primary">03 // Visual Identity</h2>
            </div>
            <div className="p-8 space-y-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                         <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Hero Image Deployment</label>
                         <div className="border-2 border-dashed border-outline-variant/40 rounded-xl p-8 flex flex-col items-center justify-center gap-4 hover:border-primary-container/50 transition-all group cursor-pointer bg-white/[0.02]">
                              <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:scale-110 transition-transform">
                                  <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                              </div>
                               <div className="text-center">
                                    <p className="text-on-surface font-medium">Drag and drop assets</p>
                                    <p className="text-outline text-xs mt-1">PNG, JPG or WEBP (Max 10MB)</p>
                                </div>
                                <button className="px-4 py-2 bg-surface-variant text-primary text-xs font-bold rounded-lg uppercase tracking-widest hover:bg-primary-container hover:text-on-primary-container transition-all">Browse Files</button>
                         </div>
                      </div>
                       <div className="space-y-4">
                            <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Preview Module</label>
                            <div className="aspect-video rounded-xl overflow-hidden border border-outline-variant/20 relative">
                                <img alt="Placeholder for event header" className="w-full h-full object-cover opacity-30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJtarCKXHoW30KMT7joR3xPN086SE_Zgbhy4OFwDxYD3L9BVlEbU3nLFDx7dOnGHbjaL3mbo7uVqxG629cQ1bcU5OLeNtg6Vfv33tF8J99JVvV5Al5RM4Kq1DYXMIfW7F2Cy1H0V2kfu9dsA-4vPpws0JBBhxwrPmTol8prPw1wRlIGkUMZ0Y90taHqFCLzOX_Iw7PsJ6ZG_jNT_QM6Zokcm8xejMW6yTox5mS6l48PWvTSZvn1lZPmJJ6N1X7zs1neS7yt-rRrg4" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-xs text-outline italic">Deployment Image Preview</span>
                                </div>
                            </div>
                       </div>
                 </div>
                 
                 <div className="space-y-4">
                     <label className="font-headline text-xs font-bold uppercase tracking-tighter text-outline-variant">Search Keywords (Tags)</label>
                     <div className="flex flex-wrap gap-2 p-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg focus-within:ring-1 focus-within:ring-primary-container">
                        <span className="flex items-center gap-1 px-3 py-1 bg-primary-container/10 text-primary-container text-xs rounded-full border border-primary-container/20">
                            #QUANTUM <button className="material-symbols-outlined text-[14px]">close</button>
                        </span>
                        <span className="flex items-center gap-1 px-3 py-1 bg-primary-container/10 text-primary-container text-xs rounded-full border border-primary-container/20">
                            #TECH-SUMMIT <button className="material-symbols-outlined text-[14px]">close</button>
                        </span>
                        <input className="bg-transparent border-none focus:ring-0 text-sm p-0 flex-grow placeholder:text-outline/30" placeholder="Add metadata tags..." type="text" />
                     </div>
                     <p className="text-[10px] text-outline italic">Separate tags with commas or press enter.</p>
                 </div>
            </div>
        </div>
        
        {/* Global Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-4 pt-6">
            <button className="w-full sm:w-auto px-10 py-4 font-headline font-bold text-outline hover:text-primary transition-all uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">visibility</span>
                Preview Deployment
            </button>
            <button className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-primary-container to-tertiary-fixed-dim text-on-primary font-headline font-black rounded-lg uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:scale-105 transition-all flex items-center justify-center gap-3">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                Create Event
            </button>
        </div>
      </section>
    </main>
  );
}
