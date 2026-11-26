import type { DefaultServerCellComponentProps } from 'payload'

export async function SlowCell({ cellData }: DefaultServerCellComponentProps) {
  await new Promise((resolve) => setTimeout(resolve, 700))
  return <span>{String(cellData)}</span>
}
