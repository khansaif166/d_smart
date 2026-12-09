import type { ImageMetadata } from "astro";

/* Loads every image in src/assets/products so products can refer to them by file name. */
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/products/*.{jpg,jpeg,png,webp}", {
  eager: true,
});

const byName: Record<string, ImageMetadata> = {};
for (const [path, mod] of Object.entries(files)) {
  byName[path.split("/").pop()!] = mod.default;
}

export function productImage(file: string): ImageMetadata {
  const img = byName[file];
  if (!img) throw new Error(`Product image not found: src/assets/products/${file}`);
  return img;
}
