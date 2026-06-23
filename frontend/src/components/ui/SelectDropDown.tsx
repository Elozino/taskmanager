import React from 'react'
import { LuChevronDown } from 'react-icons/lu';

type SelectDropDownProps = {
  options: { label: string; value: string }[]
  name: string;
  placeholder?: string
  value?: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}
const SelectDropDown: React.FC<SelectDropDownProps> = ({ options, name, placeholder, value, onChange }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  const handleSelect = (option: string) => {
    console.log('Selected option:', option)
    setIsOpen(false)
    onChange({ target: { name, value: option } } as React.ChangeEvent<HTMLSelectElement>)
  }
  return (
    <div className='relative w-full'>
      <button
        className='w-full text-sm text-black outline-none bg-white border border-slate-100 px-2.5 py-3 rounded-md mt-2 flex justify-between items-center'
        onClick={() => setIsOpen(!isOpen)}
      >
        {value ? options?.find(opt => opt.value === value)?.label : placeholder}
        <span className='ml-2'>{isOpen ? <LuChevronDown className='rotate-180' /> : <LuChevronDown />}</span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul className='absolute w-full bg-white border border-slate-100 rounded-md mt-1 shadow-md z-10'>
          {options.map((option) => (
            <li
              key={option.value}
              className='px-3 py-2 text-sm cursor-pointer hover:bg-gray-100'
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SelectDropDown