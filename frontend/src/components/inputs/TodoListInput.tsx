import { useState } from 'react'
import { HiMiniPlus, HiOutlineTrash } from 'react-icons/hi2';

export default function TodoListInput({ todoChecklist, setTodoChecklist }: { todoChecklist: string[]; setTodoChecklist: (value: string[]) => void }) {
  const [option, setOption] = useState("");

  const handleAddOption = () => {
    if (option.trim() !== "") {
      setTodoChecklist([...todoChecklist, option]);
      setOption("");
    }
  };

  const handleRemoveOption = (index: number) => {
    const updatedChecklist = todoChecklist.filter((_, i) => i !== index);
    setTodoChecklist(updatedChecklist);
  };


  return (
    <div>
      {todoChecklist.map((item, index) => (
          <div key={index} className='flex justify-between bg-ink/[0.03] border border-black/5 px-3 py-2 rounded-lg mt-3 mb-2 dark:bg-white/[0.04] dark:border-white/10'>
          <p className='text-xs font-semibold text-ink dark:text-white'>
            <span className='text-xs text-primary font-extrabold mr-2'>
              {index < 9 ? `0${index + 1}` : index + 1}
            </span>
            {item}
          </p>


          <button className='cursor-pointer' onClick={() => handleRemoveOption(index)}>
            <HiOutlineTrash className='text-lg text-primary'/>
          </button>
        </div>
      ))}

      <div className='flex items-center gap-5 mt-4'>
        <input
          type="text"
          value={option}
          onChange={(e) => setOption(e.target.value)}
          placeholder="Enter a Task"
          className='w-full text-[13px] text-ink outline-none bg-white border border-black/10 px-3 py-2 rounded-lg shadow-sm shadow-black/5 dark:text-white dark:bg-white/[0.06] dark:border-white/10 dark:placeholder:text-white/35'
        />
        <button className='card-btn text-nowrap' onClick={handleAddOption}>
          <HiMiniPlus className='text-lg' /> Add
        </button>
      </div>
    </div>
  )
}
