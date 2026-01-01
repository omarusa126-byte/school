
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wctfyxbubcacdishugpd.supabase.co'
const supabaseKey = 'sb_publishable_J7y-nbdDEi3tCrMGSLaIsw_J_GyjXXN'

export const supabase = createClient(supabaseUrl, supabaseKey)
