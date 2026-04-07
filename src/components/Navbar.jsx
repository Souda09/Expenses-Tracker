import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../config/index';
import { 
  LayoutDashboard, 
  LogOut, 
  User, 
  Menu, 
  X, 
  Wallet,
  Settings,
  Bell
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      navigate('/auth');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-2xl border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-24">
          
          {/* --- LOGO SECTION --- */}
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-all duration-300">
              <Wallet className="text-white" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white tracking-tighter leading-none">
                EXPENSE<span className="text-indigo-500">.</span>PRO
              </span>
              <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Tracker App</span>
            </div>
          </div>

          {/* --- DESKTOP NAVIGATION --- */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8 text-sm font-bold text-slate-400">
              <Link to="/" className="hover:text-white transition-all flex items-center gap-2 group">
                <LayoutDashboard size={18} className="group-hover:text-indigo-500" /> Dashboard
              </Link>
              <Link to="/about" className="hover:text-white transition-all flex items-center gap-2 group">
                <User size={18} className="group-hover:text-indigo-500" /> Profile
              </Link>
              <button className="hover:text-white transition-all flex items-center gap-2 group">
                <Settings size={18} className="group-hover:text-indigo-500" /> Settings
              </button>
            </div>

            {/* Divider */}
            <div className="h-8 w-[1px] bg-slate-800"></div>

            {/* Notification & Logout */}
            <div className="flex items-center gap-4">
              <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-900"></span>
              </button>
              
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 bg-slate-800 text-slate-300 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all active:scale-95 shadow-lg border border-slate-700/50"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>

          {/* --- MOBILE HAMBURGER --- */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 bg-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* --- MOBILE MENU --- */}
        {isOpen && (
          <div className="md:hidden pb-8 animate-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-3">
              <Link 
                to="/" 
                className="flex items-center gap-4 p-5 bg-slate-800/80 rounded-[1.5rem] text-white font-bold"
                onClick={() => setIsOpen(false)}
              >
                <LayoutDashboard size={20} className="text-indigo-500" /> Dashboard
              </Link>
              <Link 
                to="/about" 
                className="flex items-center gap-4 p-5 text-slate-400 font-bold border border-slate-800 rounded-[1.5rem]"
                onClick={() => setIsOpen(false)}
              >
                <User size={20} /> Profile
              </Link>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-4 p-5 text-red-400 font-bold border border-red-500/10 bg-red-500/5 rounded-[1.5rem]"
              >
                <LogOut size={20} /> Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;