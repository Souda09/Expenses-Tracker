import { configureStore } from '@reduxjs/toolkit';
import expenseReducer from '../features/expenseSlice';

// 'export' keyword hona lazmi hai agar aap { store } use kar rahe hain
export const store = configureStore({
  reducer: {
    expenses: expenseReducer,
  },
});