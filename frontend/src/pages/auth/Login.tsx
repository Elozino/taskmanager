import AuthLayout from '@/components/layouts/AuthLayout'
import Input from '@/components/ui/Input'
import { LoginPayload, useLogin } from '@/service/hooks/auth.service'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'



const Login = () => {
  const { handleSubmit, register, formState: { errors } } = useForm<LoginPayload>()

  const { mutateAsync, isPending } = useLogin();

  const onSubmit = (data: LoginPayload) => {
    void mutateAsync(data).catch(() => {
      // Mutation hook already surfaces the user-facing error toast.
    });
  }

  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <p className='text-xs font-extrabold uppercase text-primary'>StellarOps access</p>
        <h3 className='mt-3 text-3xl font-extrabold text-ink dark:text-white'>Welcome back</h3>
        <p className='text-sm text-ink/55 mt-2 mb-8 dark:text-white/55'>Enter your details and jump back into mission control.</p>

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
          <button disabled={isPending} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
            {isPending ? "Launching..." : "Launch Dashboard"}
          </button>

          <p className='text-[13px] text-ink/70 mt-3 dark:text-white/70'>Don't have an account? {' '}
            <Link to="/signup" className='font-extrabold text-primary underline'>Create one</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login
