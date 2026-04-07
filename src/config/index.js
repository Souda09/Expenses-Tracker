import { createClient } from '@supabase/supabase-js'; // <-- Yeh line add karein

const apiURL = 'https://gpselimmikujnawzmuwh.supabase.co';
const apiKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdwc2VsaW1taWt1am5hd3ptdXdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxMDMzNjYsImV4cCI6MjA5MDY3OTM2Nn0.8IByfysvGtM3MIqdxRNL9gGSL2WhR0QXIVbIncvMlPw';

const supabase = createClient(apiURL, apiKey);

export default supabase;