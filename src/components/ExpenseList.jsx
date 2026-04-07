import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { fetchExpenses, deleteExpense, updateExpense } from '../features/expenseSlice';
import { Trash2, Edit3, TrendingDown, Calendar, Loader2, Plus, PieChart } from 'lucide-react';
import EditModal from './EditModal';

const ExpenseList = () => {
  const { items, status } = useSelector((state) => state.expenses);
  const dispatch = useDispatch();
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentExpense, setCurrentExpense] = useState(null);

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  const total = items.reduce((acc, curr) => acc + Number(curr.amount), 0);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      dispatch(deleteExpense(id));
    }
  };

  const handleEditClick = (expense) => {
    setCurrentExpense(expense);
    setIsEditing(true);
  };

  const handleSaveUpdate = (updatedData) => {
    dispatch(updateExpense({ id: currentExpense.id, updatedData }));
    setIsEditing(false);
    setCurrentExpense(null);
  };

  if (status === 'loading') {
    return (
      <div className="flex flex-col justify-center items-center p-20 gap-4">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
        <p className="text-slate-500 font-bold animate-pulse uppercase tracking-widest text-xs">Syncing Data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      
      {/* --- TOTAL BALANCE CARD (ULTRA DARK) --- */}
      <div className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-1 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-800">
        <div className="relative z-10 p-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
               <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Live Treasury</span>
            </div>
            <h2 className="text-6xl font-black text-white tracking-tighter">
              <span className="text-indigo-500 mr-2 text-4xl">Rs.</span>
              {total.toLocaleString()}
            </h2>
          </div>
          
          <div className="flex gap-4">
             <div className="bg-slate-800/40 border border-slate-700/50 px-8 py-4 rounded-[2rem] text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Records</p>
                <p className="text-2xl font-black text-white">{items.length}</p>
             </div>
             <button className="bg-indigo-600 hover:bg-indigo-500 p-6 rounded-[2rem] text-white shadow-xl shadow-indigo-500/20 transition-all active:scale-95">
                <PieChart size={28} />
             </button>
          </div>
        </div>
        
        {/* Abstract Background Glows */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px]"></div>
      </div>

      {/* --- LIST SECTION --- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-4 mb-6">
           <h3 className="text-slate-800 font-black text-xl tracking-tight">Recent History</h3>
           <div className="h-[1px] flex-grow mx-6 bg-slate-100 hidden md:block"></div>
           <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Sorted by Date</span>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem]">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
               <Plus size={40} />
            </div>
            <p className="text-slate-400 font-bold text-lg">Your ledger is empty.</p>
          </div>
        ) : (
          items.map((exp) => (
            <div 
              key={exp.id} 
              className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row justify-between items-center transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-1"
            >
              <div className="flex items-center gap-6 w-full md:w-auto">
                {/* Modern Slate Icon Box */}
                <div className="w-16 h-16 rounded-3xl bg-slate-900 flex items-center justify-center text-white shadow-lg group-hover:bg-indigo-600 transition-colors duration-500">
                  <TrendingDown size={24} />
                </div>
                
                <div>
                  <h4 className="font-black text-slate-800 text-xl tracking-tight capitalize group-hover:text-indigo-600 transition-colors">
                    {exp.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                    <span className="flex items-center gap-1.5"><Calendar size={12}/> {exp.date}</span>
                    <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                    <span className="text-indigo-400 font-black">{exp.category}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between w-full md:w-auto mt-6 md:mt-0 gap-10">
                <div className="text-right">
                  <p className="text-2xl font-black text-slate-900 tracking-tighter">
                    -Rs. {Number(exp.amount).toLocaleString()}
                  </p>
                  <p className="text-[10px] font-black text-indigo-500/50 uppercase tracking-widest">Transaction Verified</p>
                </div>
                
                {/* Actions with Subtle Hover */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditClick(exp)}
                    className="p-4 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all active:scale-90"
                  >
                    <Edit3 size={18}/>
                  </button>
                  <button 
                    onClick={() => handleDelete(exp.id)}
                    className="p-4 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
                  >
                    <Trash2 size={18}/>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Modal (Make sure this component is created) */}
      {isEditing && (
        <EditModal 
          expense={currentExpense} 
          onClose={() => setIsEditing(false)} 
          onSave={handleSaveUpdate} 
        />
      )}
    </div>
  );
};

export default ExpenseList;