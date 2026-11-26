export async function SlowField() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return <span>Streamed document field ready</span>
}
