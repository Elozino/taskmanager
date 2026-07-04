import { showToast } from '@/config/toast';
import React, { useEffect, useRef, useState } from 'react';
import { LuTrash, LuUpload, LuUser } from 'react-icons/lu';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const ACCEPTED_IMAGE_EXTENSIONS = ".jpg,.jpeg,.png,.webp";

const ImageSelector = ({
  image,
  imageUrl,
  setImage,
}: {
  image: File | undefined,
  imageUrl?: string | null,
  setImage: React.Dispatch<React.SetStateAction<File | undefined>>
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        showToast("Only JPG, PNG, and WebP images are allowed", { type: "error" });
        event.target.value = "";
        return;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        showToast("Image must be 5MB or smaller", { type: "error" });
        event.target.value = "";
        return;
      }

      setImage(file);
    }
  }

  const removeImage = () => {
    setImage(undefined);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className='flex justify-center mb-6'>
      <input type="file" accept={ACCEPTED_IMAGE_EXTENSIONS} ref={inputRef} className='hidden' onChange={handleFileChange} />

      {!image && !imageUrl ? (
        <div className=" size-20 flex items-center justify-center bg-blue-100/50 rounded-full relative cursor-pointer">
          <LuUser className='text-4xl text-primary' />
          <button
            type='button'
            className='size-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer'
            onClick={() => inputRef.current?.click()}
          >
            <LuUpload />
          </button>
        </div>
      ) : (
        <div className="relative">
          <img src={previewUrl ?? imageUrl ?? ""} alt="profile photo" className='w-20 h-20 object-cover rounded-full' />
          <button
            type='button'
            className='size-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer'
            onClick={() => image ? removeImage() : inputRef.current?.click()}
          >
            {image ? <LuTrash /> : <LuUpload />}
          </button>
        </div>
      )}
    </div>
  )
}

export default ImageSelector
