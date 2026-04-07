import { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addExpense } from '../features/expenseSlice';
import supabase from '../config/index';
import { FaWallet, FaTag, FaDollarSign, FaCalendarAlt, FaPlus, FaChevronDown } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi'; 
import { BiLoaderAlt } from 'react-icons/bi';

const ExpenseForm = () => {
  const [formData, setFormData] = useState({ 
    title: '', 
    amount: '', 
    category: 'Food', 
    date: new Date().toISOString().split('T')[0] 
  });
  
  const [loading, setLoading] = useState(false);
  const titleRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.date) {
      return alert("Please fill all fields!");
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Session expired");

      const expenseData = {
        ...formData,
        amount: parseFloat(formData.amount),
        user_id: user.id,
      };

      await dispatch(addExpense(expenseData)).unwrap();

      setFormData({ 
        title: '', 
        amount: '', 
        category: 'Food', 
        date: new Date().toISOString().split('T')[0] 
      });
      titleRef.current?.focus();
      
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Clean Vertical Styling ---
  const labelStyle = "text-[11px] font-black text-slate-400 uppercase ml-1 mb-2 block tracking-widest";
  
  const inputBase = `
    w-full 
    pl-12 
    pr-4 
    py-4 
    rounded-2xl 
    bg-slate-50/50 
    border border-slate-200 
    focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 
    outline-none transition-all duration-300 
    text-slate-700 font-semibold text-base
    placeholder:text-slate-300
  `;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
      
      {/* Header Area */}
      <div className="flex items-center gap-4 mb-10">
        <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
          <FaWallet size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">New Expense</h3>
          <p className="text-[10px] text-slate-400 flex items-center gap-1 uppercase font-bold tracking-widest mt-1">
            <HiSparkles className="text-indigo-500" size={14} /> System Secure
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* 1. Description */}
        <div className="relative">
          <label className={labelStyle}>Description</label>
          <div className="relative flex items-center group">
            <FaTag className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input
              ref={titleRef}
              type="text"
              placeholder="What did you buy?"
              className={inputBase}
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>
        </div>

        {/* 2. Amount */}
        <div className="relative">
          <label className={labelStyle}>Amount</label>
          <div className="relative flex items-center group">
            <FaDollarSign className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              className={`${inputBase} font-black text-indigo-600`}
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
            />
          </div>
        </div>

        {/* 3. Date */}
        <div className="relative">
          <label className={labelStyle}>Date of Expense</label>
          <div className="relative flex items-center group">
            <FaCalendarAlt className="absolute left-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input
              type="date"
              className={`${inputBase} cursor-pointer`}
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
          </div>
        </div>

        {/* 4. Category */}
        <div className="relative">
          <label className={labelStyle}>Category</label>
          <div className="relative flex items-center group">
             <select 
              className={`${inputBase} appearance-none cursor-pointer pr-10`}
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="Food">🍔 Food & Drinks</option>
              <option value="Transport">🚗 Transport</option>
              <option value="Rent">🏠 Rent & Bills</option>
              <option value="Shopping">🛍️ Shopping</option>
              <option value="Health">🏥 Health</option>
              <option value="Education">📚 Education</option>
            </select>
            <FaChevronDown className="absolute right-5 text-slate-300 pointer-events-none" size={14} />
          </div>
        </div>

        {/* Action Button */}
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 mt-4 shadow-2xl shadow-indigo-100 active:scale-[0.98]"
        >
          {loading ? (
            <BiLoaderAlt size={22} className="animate-spin" />
          ) : (
            <>
              <FaPlus size={16} />
              <span className="tracking-widest uppercase text-xs">Add to Dashboard</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;