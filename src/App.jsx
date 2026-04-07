import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import supabase from './config/index';

// Components
import Auth from './components/Auth';
import Navbar from './components/Navbar';
 import Footer from './components/Footer';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Initial Session Check
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Listen for Auth Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Full Screen Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-b-4 border-indigo-500"></div>
          <p className="text-indigo-400 font-black tracking-[0.3em] text-xs uppercase">Loading Assets</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
        
        {/* Navbar: Sirf login users ko dikhega */}
        {session && <Navbar />}

        <main className="flex-grow">
          <Routes>
            {/* Auth Route */}
            <Route 
              path="/auth" 
              element={!session ? <Auth /> : <Navigate to="/" />} 
            />

            {/* Main Dashboard Route (Full Width Implementation) */}
            <Route 
              path="/" 
              element={session ? (
                <div className="w-full px-4 md:px-12 py-10">
                  
                  {/* Dashboard Header */}
                  <div className="mb-12">
                     <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Finance Dashboard</h1>
                     <p className="text-slate-500 font-bold text-sm uppercase tracking-[0.3em]">Monitor your capital in real-time</p>
                  </div>

                  {/* Main Grid: Wide Screen Optimization */}
                  <div className="flex flex-col xl:flex-row gap-12 items-start">
                    
                    {/* LEFT SIDE: Sticky Form (400px fixed width on large screens) */}
                    <div className="w-full xl:w-[450px] xl:sticky xl:top-28">
                      <div className="bg-white p-2 rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100">
                         <div className="p-8">
                            <div className="flex items-center gap-3 mb-8">
                               <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                               <h2 className="text-2xl font-black text-slate-800 tracking-tight">New Transaction</h2>
                            </div>
                            <ExpenseForm />
                         </div>
                      </div>
                    </div>

                    {/* RIGHT SIDE: History (Takes remaining full width) */}
                    <div className="flex-grow w-full">
                      <div className="flex items-center justify-between mb-8 px-4">
                        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Recent History</h2>
                        <div className="flex items-center gap-3">
                           <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                           <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Live Updates</span>
                        </div>
                      </div>
                      
                      {/* Expense Cards Container */}
                      <ExpenseList />
                    </div>

                  </div>
                </div>
              ) : <Navigate to="/auth" />} 
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to={session ? "/" : "/auth"} />} />
          </Routes>
        </main>

        Footer: Sirf login users ke liye
        {session && <Footer />}
        
      </div>
    </Router>
  );
}

export default App;