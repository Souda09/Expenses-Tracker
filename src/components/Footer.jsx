import { FaWallet, FaGithub, FaTwitter, FaLinkedinIn, FaHeart } from 'react-icons/fa';
import { IoSend } from 'react-icons/io5';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 mt-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* --- Brand & Bio --- */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20 text-white text-xl">
                <FaWallet />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">
                FIN<span className="text-indigo-500">.</span>TRACK
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-medium max-w-xs">
              Smart expense tracking for modern developers. Take control of your financial 
              journey with precision and absolute security.
            </p>
          </div>

          {/* --- Quick Navigation --- */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Platform</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li><a href="#" className="hover:text-indigo-500 transition-all hover:translate-x-1 inline-block">Finance Center</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-all hover:translate-x-1 inline-block">Expense Analytics</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-all hover:translate-x-1 inline-block">Cloud Sync</a></li>
            </ul>
          </div>

          {/* --- Support & Legal --- */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Resources</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li><a href="#" className="hover:text-indigo-500 transition-all hover:translate-x-1 inline-block">Documentation</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-all hover:translate-x-1 inline-block">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-all hover:translate-x-1 inline-block">Terms of Service</a></li>
            </ul>
          </div>

          {/* --- Connect & Updates --- */}
          <div className="space-y-8">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em]">Social Networks</h4>
            <div className="flex gap-4">
              <a href="#" className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 hover:-translate-y-1 transition-all border border-slate-800">
                <FaGithub size={20} />
              </a>
              <a href="#" className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 hover:-translate-y-1 transition-all border border-slate-800">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 hover:-translate-y-1 transition-all border border-slate-800">
                <FaLinkedinIn size={20} />
              </a>
            </div>
            
            {/* Newsletter Input */}
            <div className="relative group">
               <input 
                type="email" 
                placeholder="Get updates..." 
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white pl-5 pr-12 py-4 rounded-2xl outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
               />
               <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
                <IoSend size={14} />
               </button>
            </div>
          </div>
        </div>

        {/* --- Bottom Attribution --- */}
        <div className="pt-8 border-t border-slate-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
            <span>© {currentYear} FinTrack Dashboard</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
            <span>All Data Secured</span>
          </div>
          
          <div className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] bg-slate-900 px-5 py-2.5 rounded-full border border-slate-800/50">
            Handcrafted with <FaHeart className="text-rose-600 animate-pulse" /> by 
            <span className="text-white border-b border-indigo-500/50 pb-0.5">Souda Bibi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;