import AuthLayout from '@/components/layouts/AuthLayout'
import Input from '@/components/ui/Input'
import { LoginPayload, useLogin } from '@/service/hooks/auth.service'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'



const Login = () => {
  const { handleSubmit, register, formState: { errors } } = useForm<LoginPayload>()

  const { mutateAsync } = useLogin();

  const onSubmit = (data: LoginPayload) => mutateAsync(data)

  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
        <p className='text-xs text-slate-700 mt-1 mb-6'>Please enter your details to login</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            placeholder='email@email.com'
            type="email"
            label="Email Address"
            {...register('email', { required: 'Email is required', pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Please enter a valid email address' } })}
          />
          <Input
            placeholder='************ min 8 characters'
            type="password"
            label="Password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters',
              },
            })}
          />
          {errors && <p className='text-xs text-red-500 pb-2.5'>{errors.password?.message || errors.email?.message}</p>}
          <button className="btn-primary">
            LOGIN
          </button>

          <p className='text-[13px] text-slate-800 mt-3'>Don't have an account? {' '}
            <Link to="/signup" className='font-medium text-primary underline'>SignUp</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login