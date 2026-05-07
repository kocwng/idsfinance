// /modules/debt/debt.repo.ts
import { supabase } from '@/lib/supabase'

export const getDebts = async () => {
  const { data, error } = await supabase
    .from('debts')
    .select('*')

  if (error) throw error
  return data
}

export const insertDebt = async (payload: any) => {
  const { error } = await supabase
    .from('debts')
    .insert(payload)

  if (error) throw error
}