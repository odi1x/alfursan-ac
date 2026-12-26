export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith('https://ik.imagekit.io/')) {
    return `${src}?tr=w-${width},q-${quality || 80}`
  }
  return src
}