// import { useSelector } from 'react-redux';
// // import { Wallet, ArrowUpCircle, ArrowDownCircle, PlusCircle } from 'lucide-react';
// import ExpenseForm from '../components/ExpenseForm';
// import ExpenseList from '../components/ExpenseList';

// const Home = () => {
//   // Redux store se expenses nikalna
//   const { items: expenses } = useSelector((state) => state.expenses);

//   // 1. Total Expenses Calculate karna
//   const totalAmount = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);

//   // 2. Sirf misal ke taur par stats (Aap isse mazeed customize kar sakte hain)
//   const lastTransaction = expenses.length > 0 ? expenses[0].amount : 0;

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      
//       {/* --- HEADER SECTION --- */}
//       <div className="mb-8">
//         <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
//           Financial Dashboard
//         </h1>
//         <p className="text-slate-500 mt-1">Track your spending and save more.</p>
//       </div>

//       {/* --- SUMMARY CARDS --- */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
//         {/* Total Balance Card */}
//         <div className="bg-indigo-600 rounded-[2rem] p-6 shadow-xl shadow-indigo-200 relative overflow-hidden group">
//           <div className="relative z-10">
//             <div className="flex items-center gap-3 text-indigo-100 mb-4">
//               <Wallet size={20} />
//               <span className="text-sm font-medium uppercase tracking-wider">Total Expenses</span>
//             </div>
//             <h2 className="text-4xl font-bold text-white mb-2">
//               ${totalAmount.toLocaleString()}
//             </h2>
//             <div className="flex items-center gap-2 text-indigo-100 text-sm">
//               <PlusCircle size={14} />
//               <span>{expenses.length} Total Transactions</span>
//             </div>
//           </div>
//           {/* Decorative Circle */}
//           <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
//         </div>

//         {/* Latest Spend Card */}
//         <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
//           <div className="flex items-center justify-between mb-4">
//             <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
//               <ArrowDownCircle size={24} />
//             </div>
//             <span className="text-xs font-bold text-slate-400 uppercase">Latest Spend</span>
//           </div>
//           <div>
//             <h3 className="text-2xl font-bold text-slate-800">${lastTransaction}</h3>
//             <p className="text-slate-500 text-sm mt-1">From your last entry</p>
//           </div>
//         </div>

//         {/* Monthly Limit Card (Static for UI) */}
//         <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
//           <div className="flex items-center justify-between mb-4">
//             <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
//               <ArrowUpCircle size={24} />
//             </div>
//             <span className="text-xs font-bold text-slate-400 uppercase">Status</span>
//           </div>
//           <div>
//             <h3 className="text-2xl font-bold text-slate-800">Active</h3>
//             <p className="text-slate-500 text-sm mt-1">Real-time tracking enabled</p>
//           </div>
//         </div>

//       </div>

//       {/* --- MAIN CONTENT (Form & List) --- */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
//         {/* Left Side: Form */}
//         <div className="lg:col-span-4 sticky top-24">
//           <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
//             <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
//               Add New Expense
//             </h3>
//             <ExpenseForm />
//           </div>
//         </div>

//         {/* Right Side: List */}
//         <div className="lg:col-span-8">
//           <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 min-h-[400px]">
//              <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Transactions</h3>
//              <ExpenseList />
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Home;



import { useSelector } from 'react-redux';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

const Home = () => {
  const expenses = useSelector((state) => state.expenses?.items || []);
  const totalAmount = expenses.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      <div className="max-w-6xl mx-auto px-6 pt-10">
        
        {/* --- UNIQUE STATS BANNER --- */}
        <div className="relative overflow-hidden bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl shadow-indigo-200 mb-12">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-indigo-100 text-sm font-medium uppercase tracking-widest">Available Balance</p>
              <h2 className="text-5xl font-black mt-2">${totalAmount.toLocaleString()}</h2>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center min-w-[120px]">
                <p className="text-xs text-indigo-100">Transactions</p>
                <p className="text-xl font-bold">{expenses.length}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center min-w-[120px]">
                <p className="text-xs text-indigo-100">Status</p>
                <p className="text-xl font-bold">Active</p>
              </div>
            </div>
          </div>
          {/* Background Decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Input Form */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-6">New Entry</h3>
              <ExpenseForm />
            </div>
          </div>

          {/* Right: Transactions List */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Recent Activity</h3>
              <button className="text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full">History</button>
            </div>
            <ExpenseList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;