import { useState } from 'react';
import supabase from '../config/index';
import { Mail, Lock, User, Phone, ArrowRight, LogIn, UserPlus } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: ''
  });

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              full_name: formData.fullName,
              phone: formData.phone,
            }
          }
        });
        
        if (error) throw error;

        if (data?.user && data?.session === null) {
            alert("Registration successful! Please check your email.");
        } else {
            alert("Account Created Successfully!");
        }

        await supabase.auth.signOut();
        setIsLogin(true);
        setFormData({ email: '', password: '', fullName: '', phone: '' });
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Common Styles (Matched with ExpenseForm)
  const inputBase = `
    w-full pl-12 pr-4 py-4 
    bg-slate-50/50 border border-slate-200 
    rounded-2xl outline-none transition-all duration-300
    focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5
    text-slate-700 font-semibold text-base
    placeholder:text-slate-300
  `;

  const labelStyle = "text-[11px] font-black text-slate-400 uppercase ml-1 mb-2 block tracking-widest";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
        
        {/* Header Area (Matched Icon Styling) */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3 mb-4">
            {isLogin ? <LogIn size={28} /> : <UserPlus size={28} />}
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                {isLogin ? 'Welcome Back' : 'Create Account'}
            </h3>
            <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1 uppercase font-bold tracking-widest mt-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              Secure Authentication
            </p>
          </div>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          {!isLogin && (
            <>
              {/* Full Name */}
              <div className="relative">
                <label className={labelStyle}>Full Name</label>
                <div className="relative flex items-center group">
                  <User className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                  <input 
                    type="text" placeholder="John Doe" required
                    className={inputBase}
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
              </div>
              {/* Phone */}
              <div className="relative">
                <label className={labelStyle}>Phone Number</label>
                <div className="relative flex items-center group">
                  <Phone className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                  <input 
                    type="tel" placeholder="+92 ..." required
                    className={inputBase}
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
            </>
          )}

          {/* Email */}
          <div className="relative">
            <label className={labelStyle}>Email Address</label>
            <div className="relative flex items-center group">
              <Mail className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input 
                type="email" placeholder="name@example.com" required
                className={inputBase}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          {/* Password */}
          <div className="relative">
            <label className={labelStyle}>Password</label>
            <div className="relative flex items-center group">
              <Lock className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input 
                type="password" placeholder="••••••••" required minLength={6}
                className={inputBase}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          {/* Action Button (Matched with Post Transaction Button) */}
          <button 
            type="submit" disabled={loading}
            className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 mt-4 shadow-2xl shadow-indigo-100 active:scale-[0.98]"
          >
            {loading ? (
              <BiLoaderAlt size={22} className="animate-spin" />
            ) : (
              <>
                <span className="tracking-widest uppercase text-xs">
                    {isLogin ? 'Sign In Now' : 'Register Account'}
                </span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setFormData({ email: '', password: '', fullName: '', phone: '' });
              }}
              className="ml-2 text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              {isLogin ? 'Register' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;