import { put } from '@vercel/blob';

export const uploadToVercelBlob = async (file: Buffer, filename: string, contentType: string) => {
  try {
    const blob = await put(filename, file, {
      contentType,
      access: 'public',
      addRandomSuffix: true,
    });
    return blob;
  } catch (error) {
    console.error('Error uploading to Vercel Blob:', error);
    throw error;
  }
};
