import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { buildConfig } from 'payload'
import path from 'node:path'

export default buildConfig({
  admin: { user: 'users', importMap: { baseDir: path.resolve('src') } },
  collections: [
    { slug: 'users', auth: true, fields: [] },
    {
      slug: 'items',
      admin: {
        components: { beforeList: ['/ItemPicker#ItemPicker'] },
        useAsTitle: 'title',
        defaultColumns: ['title'],
      },
      fields: [
        {
          name: 'slowUI',
          type: 'ui',
          admin: { components: { Field: '/SlowField#SlowField' } },
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          admin: { components: { Cell: '/SlowCell#SlowCell' } },
        },
      ],
    },
  ],
  db: sqliteAdapter({ client: { url: 'file:./repro.sqlite' } }),
  secret: 'local-only-list-repro-secret',
})
