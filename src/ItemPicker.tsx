'use client'

import { useListDrawer } from '@payloadcms/ui'

/** Opens the same Payload list drawer that relationship and upload inputs use. */
export function ItemPicker() {
  const [Drawer, Toggle] = useListDrawer({ collectionSlugs: ['items'] })
  return (
    <>
      <Toggle>Browse items</Toggle>
      <Drawer allowCreate={false} />
    </>
  )
}
