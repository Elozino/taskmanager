import React from 'react'
import { HiMiniPlus, HiOutlineTrash } from 'react-icons/hi2';
import { LuPaperclip } from 'react-icons/lu';

export default function AttachmentsInput({ attachments, setAttachments }: { attachments: string[]; setAttachments: (value: string[]) => void }) {
  const [option, setOption] = React.useState('');

  const handleAddOption = () => {
    if (option.trim()) {
      setAttachments([...attachments, option]);
      setOption('');
    }
  };

  const handleDeleteOption = (index: number) => {
    const updatedAttachments = attachments.filter((_, i) => i !== index);
    setAttachments(updatedAttachments);
  };


  return (
    <div>
      {attachments.map((attachment, index) => (
        <div key={index} className='flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mb-3 mt-2'>
          <div className='flex-1 flex items-center gap-3 border border-gray-100'>
            <LuPaperclip className='text-gray-400' />
            <p className='text-sm text-black'>{attachment}</p>
          </div>

          <button onClick={() => handleDeleteOption(index)} className='cursor-pointer'>
            <HiOutlineTrash className='text-lg text-red-400' />
          </button>
        </div>
      ))}

      <div className='flex items-center gap-5 mt-4'>
        <div className='flex-1 flex items-center gap-3 border border-gray-100 rounded-md px-3'>
          <LuPaperclip className='text-gray-400' />
          <input
            type="text" onChange={(e) => setOption(e.target.value)}
            className='w-full text-[13px] text-black outline-none bg-white py-2'
            value={option}
            placeholder="Add File Link..."
          />
        </div>

        <button onClick={handleAddOption} className='card-btn text-nowrap'>
          <HiMiniPlus className='text-lg' /> Add
        </button>
        </div>
    </div>
  )
}
