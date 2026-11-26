'use client'

import { useDocumentDrawer, useListDrawer } from '@payloadcms/ui'

export function ItemPicker() {
  const [Drawer, Toggle] = useListDrawer({ collectionSlugs: ['items'] })
  const [EditDrawer, EditToggle] = useDocumentDrawer({ collectionSlug: 'items', id: 1 })
  return (
    <>
      <Toggle>Browse items</Toggle>
      <Drawer allowCreate={false} />
      <EditToggle>Edit existing item</EditToggle>
      <EditDrawer />
    </>
  )
}
