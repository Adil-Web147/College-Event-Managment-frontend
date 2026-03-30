import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <main className="flex-grow flex items-center justify-center relative pt-20 pb-12 overflow-hidden min-h-screen">
      {/* Abstract Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-container/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary-container/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-20"></div>

      {/* Login Card */}
      <div className="relative w-full max-w-md px-6">
        <div className="glass-panel rounded-xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Card Header */}
          <div className="text-center mb-10">
            <h1 className="font-headline text-3xl font-bold tracking-tight text-primary-fixed-dim neo-glow-text mb-2">Sign In to Your Account</h1>
            <p className="text-on-surface-variant font-body text-sm tracking-wide">Enter your academic credentials to proceed.</p>
          </div>

          {/* Form */}
          <form className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2 group">
              <label className="block text-xs font-label uppercase tracking-widest text-outline" htmlFor="email">University Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-1 text-primary pointer-events-none">
                  <span className="material-symbols-outlined text-[20px]">alternate_email</span>
                </div>
                <input className="w-full bg-transparent border-0 border-b border-outline/30 py-3 pl-8 text-on-surface focus:ring-0 focus:border-primary-container transition-all placeholder:text-outline/50" id="email" name="email" placeholder="name@university.edu" required type="email" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2 group">
              <label className="block text-xs font-label uppercase tracking-widest text-outline" htmlFor="password">Security Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-1 text-primary pointer-events-none">
                  <span className="material-symbols-outlined text-[20px]">lock_open</span>
                </div>
                <input className="w-full bg-transparent border-0 border-b border-outline/30 py-3 pl-8 text-on-surface focus:ring-0 focus:border-primary-container transition-all placeholder:text-outline/50" id="password" name="password" placeholder="••••••••••••" required type="password" />
                <button className="absolute inset-y-0 right-0 flex items-center pr-1 text-outline hover:text-primary transition-colors" type="button">
                  <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between py-2">
              <label className="flex items-center cursor-pointer group">
                <div className="relative">
                  <input className="sr-only peer" type="checkbox" />
                  <div className="w-5 h-5 border border-outline/50 rounded-sm peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px] text-on-primary font-bold opacity-0 peer-checked:opacity-100">check</span>
                  </div>
                </div>
                <span className="ml-3 text-xs font-label text-on-surface-variant group-hover:text-on-surface transition-colors">Remember me</span>
              </label>
              <Link className="text-xs font-label text-secondary-fixed hover:text-secondary-container transition-colors tracking-wide" to="#">Forgot Password?</Link>
            </div>

            {/* Submit Button */}
            <button className="w-full py-4 rounded-lg bg-gradient-to-r from-primary-container to-primary-fixed-dim text-on-primary-container font-headline font-bold text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] active:scale-95 transition-all duration-200" type="submit">
              Login
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-10 text-center">
            <p className="text-xs font-body text-on-surface-variant">
              Don't have an account? 
              <Link className="text-primary-container font-bold ml-1 hover:underline underline-offset-4 decoration-primary-container/30" to="#">Sign Up</Link>
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-container/20 to-transparent blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-secondary-container/10 to-transparent blur-2xl pointer-events-none"></div>
        </div>

        {/* Academic Credential Badge */}
        <div className="mt-6 flex justify-center opacity-40">
          <div className="flex items-center space-x-2 px-4 py-1.5 rounded-full border border-outline/20 bg-surface-container-lowest/50 backdrop-blur-md">
            <span className="material-symbols-outlined text-[16px] text-secondary-fixed">verified_user</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-label text-outline">Secured Academic Gateway</span>
          </div>
        </div>
      </div>
    </main>
  );
}
