import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Tenants } from './collections/Tenants'
import { Homepage } from './collections/Homepage'
import { Pages } from './collections/Pages'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Tenants, Homepage, Pages],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'this-is-a-secret',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/repro',
  }),
  sharp,
  plugins: [
    multiTenantPlugin({
      collections: {
        // One homepage per tenant — isGlobal means unique tenant field
        homepage: { isGlobal: true },
        // Many pages per tenant
        pages: {},
      },
      tenantsArrayField: { includeDefaultField: false },
      tenantField: {
        access: { read: () => true, update: () => true },
      },
      userHasAccessToAllTenants: () => true,
    }),
  ],
})
