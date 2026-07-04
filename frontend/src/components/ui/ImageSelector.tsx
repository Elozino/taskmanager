import React, { useRef } from 'react';
import { LuTrash, LuUpload, LuUser } from 'react-icons/lu';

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
    }
  }

  const removeImage = () => {
    setImage(undefined);
  }

  return (
    <div className='flex justify-center mb-6'>
      <input type="file" accept="image/*" ref={inputRef} className='hidden' onChange={handleFileChange} />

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
          <img src={image ? URL.createObjectURL(image) : imageUrl ?? ""} alt="profile photo" className='w-20 h-20 object-cover rounded-full' />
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
