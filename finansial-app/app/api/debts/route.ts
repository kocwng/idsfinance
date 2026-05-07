// /app/api/debts/route.ts
import { NextResponse } from 'next/server'
import * as service from '@/modules/debt/debt.service'

export async function GET() {
  const data = await service.listDebts()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()

  await service.createDebt(body)

  return NextResponse.json({ message: 'ok' })
}