import crypto from "crypto";

interface CloudinaryUploadInput {
  buffer: Buffer;
  mimetype: string;
}

interface CloudinaryUploadResponse {
  secure_url?: string;
  public_id?: string;
  error?: {
    message?: string;
  };
}

const getCloudinaryConfig = () => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const folder = process.env.CLOUDINARY_FOLDER || "stellarops/profiles";

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary is not configured");
  }

  return { cloudName, apiKey, apiSecret, folder };
};

const signParams = (params: Record<string, string>, apiSecret: string) => {
  const payload = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return crypto
    .createHash("sha1")
    .update(`${payload}${apiSecret}`)
    .digest("hex");
};

export const uploadImageToCloudinary = async ({
  buffer,
  mimetype,
}: CloudinaryUploadInput) => {
  const { cloudName, apiKey, apiSecret, folder } = getCloudinaryConfig();
  const uploadParams = {
    folder,
    timestamp: Math.round(Date.now() / 1000).toString(),
  };

  const body = new URLSearchParams({
    ...uploadParams,
    api_key: apiKey,
    file: `data:${mimetype};base64,${buffer.toString("base64")}`,
    signature: signParams(uploadParams, apiSecret),
  });

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body,
    }
  );

  const data = (await response.json()) as CloudinaryUploadResponse;

  if (!response.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Image upload failed");
  }

  return {
    imageUrl: data.secure_url,
    publicId: data.public_id,
  };
};
