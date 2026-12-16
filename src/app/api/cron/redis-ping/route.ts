import { NextResponse } from 'next/server'
import { pingRedis } from '@/lib/rate-limit'

/** Called daily by the cron job in vercel.json; Vercel sends CRON_SECRET as a bearer token. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    await pingRedis()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Redis ping failed:', error)
    return NextResponse.json({ error: 'Redis ping failed' }, { status: 500 })
  }
}
