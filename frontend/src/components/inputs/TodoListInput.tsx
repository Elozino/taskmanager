import React, { useState } from 'react'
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
          <div key={index} className='flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mt-3 mb-2 '>
          <p className='text-xs text-black'>
            <span className='text-xs text-gray-400 font-semibold mr-2'>
              {index < 9 ? `0${index + 1}` : index + 1}
            </span>
            {item}
          </p>


          <button className='cursor-pointer' onClick={() => handleRemoveOption(index)}>
            <HiOutlineTrash className='text-lg text-red-500'/>
          </button>
        </div>
      ))}

      <div className='flex items-center gap-5 mt-4'>
        <input
          type="text"
          value={option}
          onChange={(e) => setOption(e.target.value)}
          placeholder="Enter a Task"
          className='w-full text-[13px] text-black outline-none bg-white border border-gray-100 px-3 py-2 rounded-md'
        />
        <button className='card-btn text-nowrap' onClick={handleAddOption}>
          <HiMiniPlus className='text-lg' /> Add
        </button>
      </div>
    </div>
  )
}
