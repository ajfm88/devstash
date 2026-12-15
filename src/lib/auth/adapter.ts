import { PrismaAdapter } from '@auth/prisma-adapter'
import type { Adapter } from 'next-auth/adapters'
import { prisma } from '@/lib/prisma'
import { isDemoUser } from '@/lib/demo'

const base = PrismaAdapter(prisma)

/**
 * Auth.js links a new GitHub or Google identity to whoever is signed in, or to the account with the same
 * email. Both end here, so this is where the shared demo account refuses to gain a second way in.
 */
export const authAdapter: Adapter = {
  ...base,
  async linkAccount(account): Promise<void> {
    const user = await prisma.user.findUnique({ where: { id: account.userId }, select: { email: true } })
    if (isDemoUser(user?.email)) {
      throw new Error('The demo account cannot be linked to a sign-in provider')
    }
    await base.linkAccount?.(account)
  },
}
