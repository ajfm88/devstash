import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const { set } = vi.hoisted(() => ({ set: vi.fn() }))

vi.mock('@upstash/redis', () => ({
  Redis: class Redis {
    set = set
  },
}))

import { GET } from './route'

function get(authorization?: string) {
  return GET(
    new Request('http://localhost/api/cron/redis-ping', { headers: authorization ? { authorization } : {} })
  )
}

describe('GET /api/cron/redis-ping', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubEnv('CRON_SECRET', 'cron-secret')
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token')
    set.mockResolvedValue('OK')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('returns 401 without the right secret', async () => {
    expect((await get()).status).toBe(401)
    expect((await get('Bearer wrong')).status).toBe(401)
    expect(set).not.toHaveBeenCalled()
  })

  it('returns 401 when no secret is configured', async () => {
    vi.stubEnv('CRON_SECRET', '')

    expect((await get('Bearer ')).status).toBe(401)
    expect((await get('Bearer undefined')).status).toBe(401)
    expect(set).not.toHaveBeenCalled()
  })

  it('writes to Redis', async () => {
    const res = await get('Bearer cron-secret')

    expect(res.status).toBe(200)
    expect(set).toHaveBeenCalledWith('keep-alive', expect.any(String))
  })

  it('returns 500 when Redis fails', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    set.mockRejectedValue(new Error('database not found'))

    expect((await get('Bearer cron-secret')).status).toBe(500)
    errorSpy.mockRestore()
  })
})
