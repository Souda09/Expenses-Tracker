import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import supabase from '../config/index';

// 1. Fetch Expenses (Sirf current user ka data)
export const fetchExpenses = createAsyncThunk('expenses/fetch', async () => {
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
});

// 2. Add Expense (User ID attach kar ke)
export const addExpense = createAsyncThunk('expenses/add', async (newExpense) => {
  // Pehle logged-in user ki details lein
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("User not authenticated");

  // Expense ke data mein user_id shamil karein
  const expenseWithUser = {
    ...newExpense,
    user_id: user.id, // Yeh column database table mein hona chahiye
  };

  const { data, error } = await supabase
    .from('expenses')
    .insert([expenseWithUser])
    .select();

  if (error) throw error;
  return data[0];
});

// 3. Delete Expense
export const deleteExpense = createAsyncThunk('expenses/delete', async (id) => {
  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return id;
});

// 4. Update Expense
export const updateExpense = createAsyncThunk('expenses/update', async ({ id, updatedData }) => {
  const { data, error } = await supabase
    .from('expenses')
    .update(updatedData)
    .eq('id', id)
    .select();

  if (error) throw error;
  return data[0];
});

const expenseSlice = createSlice({
  name: 'expenses',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Cases
      .addCase(fetchExpenses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchExpenses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Add Case
      .addCase(addExpense.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // Delete Case
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      // Update Case
      .addCase(updateExpense.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export default expenseSlice.reducer;