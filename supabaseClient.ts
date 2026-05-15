import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nerkfkrjgsvflwgqdkee.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5lcmtma3JqZ3N2Zmx3Z3Fka2VlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NDA2NzMsImV4cCI6MjA5NDQxNjY3M30.F37kEww7m3OzUwd9c_V7tjoiI0auNMAbMiWMe9XBnKc';

export const supabase = createClient(supabaseUrl, supabaseKey);
