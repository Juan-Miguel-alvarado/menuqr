/** Achica y comprime una foto en el navegador antes de subirla (WebP, máx. `max` px). */
export async function compressImage(file: File, max = 1200, quality = 0.8): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/webp", quality));
  if (!blob) throw new Error("No se pudo procesar la imagen");
  return blob;
}

/** Sube una imagen al bucket `media` dentro de la carpeta del restaurante. */
export async function uploadImage(
  supabase: ReturnType<typeof import("@/lib/supabase/client").createClient>,
  restaurantId: string,
  file: File,
  max?: number,
): Promise<string> {
  const blob = await compressImage(file, max);
  const path = `${restaurantId}/${crypto.randomUUID()}.webp`;
  const { error } = await supabase.storage.from("media").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000" });
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}
