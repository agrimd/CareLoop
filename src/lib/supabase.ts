import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hovirsapvvubkblwoahn.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhvdmlyc2FwdnZ1YmtibHdvYWhuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTExNTMwNzEsImV4cCI6MjA2NjcyOTA3MX0.6nuaqMXur_--EAUjD6a-aLCMVp4aq-U41Ev0OQf7KcM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// For server-side operations that need elevated permissions
export const supabaseAdmin = createClient(
  supabaseUrl,
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhvdmlyc2FwdnZ1YmtibHdvYWhuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTE1MzA3MSwiZXhwIjoyMDY2NzI5MDcxfQ.r0zVl_swJfyRo2joPuiCbu40k-gQnxdFduqa-ZjE6ig',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
) 