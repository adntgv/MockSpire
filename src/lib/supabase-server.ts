import { createClient } from '@supabase/supabase-js';
import { Database } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fjmriicjrvypzamxlhdi.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqbXJpaWNqcnZ5cHphbXhsaGRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0MjEyOTIsImV4cCI6MjA3NDk5NzI5Mn0.Ejm6MqbsPD3zLj3Lk7_UP4zQSi4P8nqYPjTfj0J0Qis';

export const supabaseServer = createClient<Database>(supabaseUrl, supabaseServiceKey);
