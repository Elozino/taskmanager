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
        <div key={index} className='flex justify-between bg-ink/[0.03] border border-black/5 px-3 py-2 rounded-lg mb-3 mt-2 dark:bg-white/[0.04] dark:border-white/10'>
          <div className='flex-1 flex items-center gap-3'>
            <LuPaperclip className='text-tealcore' />
            <p className='text-sm font-semibold text-ink dark:text-white'>{attachment}</p>
          </div>

          <button onClick={() => handleDeleteOption(index)} className='cursor-pointer'>
            <HiOutlineTrash className='text-lg text-primary' />
          </button>
        </div>
      ))}

      <div className='flex items-center gap-5 mt-4'>
        <div className='flex-1 flex items-center gap-3 border border-black/10 rounded-lg px-3 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-white/[0.06]'>
          <LuPaperclip className='text-tealcore' />
          <input
            type="text" onChange={(e) => setOption(e.target.value)}
            className='w-full text-[13px] text-ink outline-none bg-white py-2 dark:text-white dark:bg-transparent dark:placeholder:text-white/35'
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
