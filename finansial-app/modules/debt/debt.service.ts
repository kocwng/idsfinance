// /modules/debt/debt.service.ts
import * as repo from './debt.repo'

export const listDebts = async () => {
  return await repo.getDebts()
}

export const createDebt = async (data: {
  name: string
  amount: number
  group_id: string
}) => {
  return await repo.insertDebt({
    name: data.name,
    principal: data.amount,
    remaining_amount: data.amount,
    group_id: data.group_id
  })
}