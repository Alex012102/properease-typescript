// /src/lib/supabase/fileUpload.ts

/**
 * Uploads an image and returns the storage path.
 * @param {File} file - The file from your input
 * @param {string} bucket - Your bucket name e.g. 'images'
 * @param {string} folder - Optional folder e.g. 'profile_images' - use id for properties and units
 * @returns {string} path - Store this in your DB row
 */

import { supabase } from "../../services/supabaseClient";

export interface UploadedFile {
  path: string;
  url: string;
  name: string;
}

export async function uploadFiles(
  files: File | File[],
  bucket: string,
  folder: string = "",
): Promise<UploadedFile[]> {
  const fileArray = Array.isArray(files) ? files : [files];

  const uploads = fileArray.map(async (file: File) => {
    const ext = file.name.split(".").pop();
    const path = folder
      ? `${folder}/${crypto.randomUUID()}.${ext}`
      : `${crypto.randomUUID()}.${ext}`;

    const { error } = await supabase.storage.from(bucket).upload(path, file);
    if (error) throw error;

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);

    return {
      path,
      url: data.publicUrl,
      name: file.name,
    } satisfies UploadedFile;
  });

  return Promise.all(uploads);
}

export async function deleteFiles(
  paths: string[],
  bucket: string,
): Promise<void> {
  const { error } = await supabase.storage.from(bucket).remove(paths);
  if (error) throw error;
}
