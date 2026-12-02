// Maps sign id -> image URL (inlined as data URIs in the single-file build).
const files = import.meta.glob('../assets/signs/*.jpg', { eager: true, query: '?url', import: 'default' })

export const signImage = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.jpg', ''), url])
)
