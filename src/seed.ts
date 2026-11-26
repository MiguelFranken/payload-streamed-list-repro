import { getPayload } from 'payload'
import config from './payload.config'

const payload = await getPayload({ config })
if (!(await payload.count({ collection: 'users' })).totalDocs) {
  await payload.create({
    collection: 'users',
    data: { email: 'admin@example.test', password: 'local-repro-only' },
  })
}
if (!(await payload.count({ collection: 'items' })).totalDocs) {
  for (const title of ['Alpha', 'Bravo', 'Charlie', 'Delta']) {
    await payload.create({ collection: 'items', data: { title } })
  }
}
await payload.destroy()
