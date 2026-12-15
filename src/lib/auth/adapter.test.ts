import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { AdapterAccount } from 'next-auth/adapters'

const { linkAccount } = vi.hoisted(() => ({ linkAccount: vi.fn() }))

vi.mock('@auth/prisma-adapter', () => ({ PrismaAdapter: () => ({ linkAccount }) }))

vi.mock('@/lib/prisma', () => ({ prisma: { user: { findUnique: vi.fn() } } }))

import { prisma } from '@/lib/prisma'
import { DEMO_USER_EMAIL } from '@/lib/demo'
import { authAdapter } from './adapter'

const mockFindUnique = vi.mocked(prisma.user.findUnique)

const account: AdapterAccount = {
  userId: 'user-1',
  type: 'oauth',
  provider: 'github',
  providerAccountId: '42',
}

describe('authAdapter.linkAccount', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('refuses to link a provider to the shared demo account', async () => {
    mockFindUnique.mockResolvedValue({ email: DEMO_USER_EMAIL } as never)

    await expect(authAdapter.linkAccount?.(account)).rejects.toThrow('demo account')
    expect(linkAccount).not.toHaveBeenCalled()
  })

  it('links a provider to any other account', async () => {
    mockFindUnique.mockResolvedValue({ email: 'sam@example.com' } as never)

    await authAdapter.linkAccount?.(account)
    expect(linkAccount).toHaveBeenCalledWith(account)
  })
})
