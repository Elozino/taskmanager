import ImageSelector from "@/components/ui/ImageSelector";
import Input from "@/components/ui/Input";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useAuthContext } from "@/context/AuthContext";
import {
  UpdateProfilePayload,
  useUpdateProfile,
  useUploadImage,
} from "@/service/hooks/auth.service";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const Profile = () => {
  const { user } = useAuthContext();
  const [image, setImage] = useState<File | undefined>();
  const { mutateAsync: uploadImage, isPending: isUploadingImage } =
    useUploadImage();
  const { mutateAsync: updateProfile, isPending: isUpdatingProfile } =
    useUpdateProfile();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<UpdateProfilePayload>({
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      password: "",
      profileImageUrl: user?.profileImageUrl ?? null,
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        password: "",
        profileImageUrl: user.profileImageUrl ?? null,
      });
    }
  }, [reset, user]);

  const onSubmit = async (data: UpdateProfilePayload) => {
    try {
      let profileImageUrl = user?.profileImageUrl ?? null;

      if (image) {
        const uploadResponse = await uploadImage(image);
        profileImageUrl = uploadResponse.imageUrl;
      }

      await updateProfile({
        ...data,
        password: data.password?.trim() ? data.password : undefined,
        profileImageUrl,
      });

      setImage(undefined);
    } catch {
      // Mutation hooks already surface the user-facing error toast.
    }
  };

  return (
    <DashboardLayout activeMenu="Profile">
      <div className="mt-5 mb-10">
        <div className="form-card max-w-3xl">
          <div>
            <p className="text-xs font-extrabold uppercase text-primary">
              Identity console
            </p>
            <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-ink dark:text-white">
              Edit profile
            </h2>
            <p className="mt-2 text-sm font-medium text-ink/50 dark:text-white/50">
              Keep your workspace presence fresh and recognizable.
            </p>
          </div>

          <form className="mt-8" onSubmit={handleSubmit(onSubmit)}>
            <ImageSelector
              image={image}
              imageUrl={user?.profileImageUrl}
              setImage={setImage}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                {...register("name", { required: "Full name is required" })}
              />
              <Input
                label="Email Address"
                placeholder="email@email.com"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
              />
            </div>

            <Input
              label="New Password"
              placeholder="Leave blank to keep current password"
              type="password"
              {...register("password", {
                validate: (value) =>
                  !value ||
                  value.length >= 8 ||
                  "Password must be at least 8 characters",
              })}
            />

            {errors && (
              <p className="text-xs text-red-500 pb-2.5">
                {errors.name?.message ||
                  errors.email?.message ||
                  errors.password?.message}
              </p>
            )}

            <button
              className="btn-primary md:max-w-60 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isUploadingImage || isUpdatingProfile}
            >
              {isUploadingImage || isUpdatingProfile
                ? "Saving..."
                : "Save Profile"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
