import React, { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa'

const Input = ({ label, ...props }: { label: string } & React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>) => {
  const [showPassword, setShowPassword] = useState(false)

  const toggleShowPassword = () => setShowPassword(!showPassword)
  return (
    <div className=''>
      <label htmlFor="" className='text-sm text-slate-800'>{label}</label>
      <div className="input-box">
        <input
          className='w-full bg-transparent outline-none'
          type={props.type === 'password' ? (!showPassword ? 'password' : 'text') : props.type}
          {...props}
        />
        {props.type === 'password'
          && <>
            {showPassword
              ? <FaRegEye size={22} className='text-primary cursor-pointer' onClick={toggleShowPassword} />
              : <FaRegEyeSlash size={22} className='text-slate-400 cursor-pointer' onClick={toggleShowPassword} />
            }
          </>}
      </div>
    </div>
  )
}

export default Input