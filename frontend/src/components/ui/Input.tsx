import React, { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa'

const Input = ({ label, ...props }: { label: string } & React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>) => {
  const [showPassword, setShowPassword] = useState(false)

  const toggleShowPassword = () => setShowPassword(!showPassword)
  return (
    <div className=''>
      <label htmlFor="" className='text-sm font-bold text-ink dark:text-white'>{label}</label>
      <div className="input-box">
        <input
          className='w-full bg-transparent outline-none placeholder:text-ink/35 dark:placeholder:text-white/35'
          {...props}
          type={props.type === 'password' ? (!showPassword ? 'password' : 'text') : props.type}
        />
        {props.type === 'password'
          && <>
            {showPassword
              ? <FaRegEye size={22} className='text-primary cursor-pointer' onClick={toggleShowPassword} />
              : <FaRegEyeSlash size={22} className='text-ink/35 cursor-pointer dark:text-white/35' onClick={toggleShowPassword} />
            }
          </>}
      </div>
    </div>
  )
}

export default Input
