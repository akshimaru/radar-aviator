export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const MAX_UPLOAD_SIZE_MB = 8;

export function validateUploadFile(file: File) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: "Formato inválido. Envie PNG, JPG ou WEBP.",
    };
  }

  const sizeMb = file.size / (1024 * 1024);
  if (sizeMb > MAX_UPLOAD_SIZE_MB) {
    return {
      valid: false,
      message: `Arquivo acima do limite de ${MAX_UPLOAD_SIZE_MB}MB.`,
    };
  }

  return {
    valid: true,
    message: "Arquivo pronto para análise.",
  };
}

export function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

