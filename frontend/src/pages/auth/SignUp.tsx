import AuthLayout from '@/components/layouts/AuthLayout'
import ImageSelector from '@/components/ui/ImageSelector'
import Input from '@/components/ui/Input'
import { SignUpPayload, useRegister, useUploadImage } from '@/service/hooks/auth.service'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

const SignUp = () => {
  const { handleSubmit, register, formState: { errors }, setError, clearErrors } = useForm<SignUpPayload>()
  const [image, setImage] = useState<File | undefined>();

  const { mutateAsync, isPending } = useRegister();
  const { mutateAsync: uploadImage, isPending: isUploadingImage } = useUploadImage()

  useEffect(() => {
    if (image) {
      clearErrors("profileImageUrl");
    }
  }, [clearErrors, image])

  const onSubmit = async (data: SignUpPayload) => {
    if (!image) {
      setError("profileImageUrl", { message: "Profile image is required" })
      return
    }

    clearErrors("profileImageUrl");

    try {
      const dataURI = await uploadImage(image)
      if (dataURI) {
        await mutateAsync({ ...data, profileImageUrl: dataURI?.imageUrl });
      }
    } catch {
      // Mutation hooks already surface the user-facing error toast.
    }
  };

  return (
    <AuthLayout>
      <div className='lg:w-[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center'>
        <p className='text-xs font-extrabold uppercase text-primary'>Join StellarOps</p>
        <h3 className='mt-3 text-3xl font-extrabold text-ink dark:text-white'>Create your command profile</h3>
        <p className='text-sm text-ink/55 mt-2 mb-6 dark:text-white/55'>Set up your workspace identity and start moving work with clarity.</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <ImageSelector
            image={image}
            setImage={setImage}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Full Name" placeholder='John Doe' {...register('name', { required: 'Full name is required' })} />
            <Input
              placeholder='email@email.com'
              type="email"
              label="Email Address"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Please enter a valid email address'
                }
              })}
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
            <Input
              placeholder='6 Digit Code'
              type="text"
              label="Admin Invite Token"
              {...register('adminInviteToken')}
            />
          </div>
          {errors && <p className='text-xs text-red-500 pb-2.5'>{errors.name?.message || errors.email?.message || errors.password?.message || errors?.profileImageUrl?.message}</p>}
          <button
            disabled={isPending || isUploadingImage}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
            SIGN UP
          </button>

          <p className='text-[13px] text-ink/70 mt-3 dark:text-white/70'>Already have an account?{' '}
            <Link to="/login" className='font-extrabold text-primary underline'>Login</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default SignUp
