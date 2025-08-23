import { createClient, SupabaseClient } from '@supabase/supabase-js'

// As variáveis serão carregadas pelo ConfigService do NestJS
// Este arquivo será usado apenas para exportar o cliente
export let supabase: SupabaseClient

export function initializeSupabase(url: string, key: string) {
  supabase = createClient(url, key)
  return supabase
}
