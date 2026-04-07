import { useState } from 'react';
import { X, Calendar, Tag, CircleDollarSign } from 'lucide-react';

const EditModal = ({ expense, onClose, onSave }) => {
  // Initial state mein purana data load ho raha hai
  const [editData, setEditData] = useState({ ...expense });

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
      {/* Modal Container */}
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-8 border border-slate-100 relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-black text-slate-800 mb-6 tracking-tight">Update Transaction</h2>
        
        <div className="space-y-5">
          {/* Description Input */}
          <div className="relative">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block tracking-widest">Description</label>
            <div className="relative">
              <input 
                type="text" 
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700"
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
              />
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          {/* Amount Input */}
          <div className="relative">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block tracking-widest">Amount</label>
            <div className="relative">
              <input 
                type="number" 
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold text-slate-800"
                value={editData.amount}
                onChange={(e) => setEditData({...editData, amount: e.target.value})}
              />
              <CircleDollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          {/* Category Selector */}
          <div className="relative">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block tracking-widest">Category</label>
            <select 
              className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-600 appearance-none cursor-pointer"
              value={editData.category}
              onChange={(e) => setEditData({...editData, category: e.target.value})}
            >
              <option value="Food">🍔 Food & Drinks</option>
              <option value="Transport">🚗 Transport</option>
              <option value="Rent">🏠 Rent & Bills</option>
              <option value="Shopping">🛍️ Shopping</option>
              <option value="Health">🏥 Health</option>
              <option value="Education">📚 Education</option>
            </select>
          </div>

          {/* Date Input */}
          <div className="relative">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block tracking-widest">Date</label>
            <div className="relative">
              <input 
                type="date" 
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-600"
                value={editData.date}
                onChange={(e) => setEditData({...editData, date: e.target.value})}
              />
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8">
          <button 
            onClick={onClose}
            className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all active:scale-95"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSave(editData)}
            className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;