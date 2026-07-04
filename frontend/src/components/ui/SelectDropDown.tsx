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
        type="button"
        className='w-full text-sm text-ink outline-none bg-white border border-black/10 px-3.5 py-3 rounded-lg mt-2 flex justify-between items-center shadow-sm shadow-black/5 dark:text-white dark:bg-white/[0.06] dark:border-white/10'
        onClick={() => setIsOpen(!isOpen)}
      >
        {value ? options?.find(opt => opt.value === value)?.label : placeholder}
        <span className='ml-2'>{isOpen ? <LuChevronDown className='rotate-180' /> : <LuChevronDown />}</span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul className='absolute w-full bg-white border border-black/10 rounded-lg mt-1 shadow-xl shadow-black/10 z-10 overflow-hidden dark:bg-[#151824] dark:border-white/10'>
          {options.map((option) => (
            <li
              key={option.value}
              className='px-3 py-2 text-sm font-semibold cursor-pointer hover:bg-primary/5 dark:text-white dark:hover:bg-primary/15'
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
