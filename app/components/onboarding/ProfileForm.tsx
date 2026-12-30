"use client";

import { Dices } from "lucide-react";
import Button from "@/app/components/ui/Button";
import Field from "@/app/components/ui/Field";
import Image from "next/image";
import { avatarUrl, randomSeed } from "@/app/utils/random-seed";
import { Dispatch, SetStateAction } from "react";
import { OnboardingData, OnboardingErrorState } from "@/app/types/onboarding";
import FormMessage from "@/app/components/ui/FormMessage";

interface ProfileFormProps {
  // Lets the dialog's button, which sits outside the form, submit it.
  id: string;
  onSubmit: () => void;
  data: OnboardingData;
  setData: Dispatch<SetStateAction<OnboardingData>>;
  errors?: OnboardingErrorState;
}

const ProfileForm = ({
  id,
  onSubmit,
  data,
  setData,
  errors,
}: ProfileFormProps) => {
  const handleRandomAvatar = () => {
    setData((prevData) => ({
      ...prevData,
      profile: { ...prevData.profile, avatar: avatarUrl(randomSeed()) },
    }));
  };

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData((prevData) => ({
      ...prevData,
      profile: {
        ...prevData.profile,
        [name]: value,
      },
    }));
  };

  return (
    <form
      id={id}
      className="flex flex-col gap-4"
      // The dialog validates and shows its own messages.
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <Image
            src={data.profile.avatar}
            alt="Your avatar"
            width={96}
            height={96}
            className="size-14 rounded-sm border-2 border-ink"
            unoptimized
          />
          <Button
            type="button"
            onClick={handleRandomAvatar}
            variant="outline"
            className="min-h-11 px-3 py-2 text-base"
          >
            <Dices aria-hidden className="size-5" />
            Reroll avatar
          </Button>
        </div>
        <FormMessage error={errors?.avatar} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Field
            name="first_name"
            label="First name"
            type="text"
            placeholder="Ada"
            autoComplete="given-name"
            autoFocus
            maxLength={64}
            value={data.profile.first_name}
            onChange={handleDataChange}
          />

          <FormMessage error={errors?.first_name} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Field
            name="last_name"
            label="Last name"
            type="text"
            value={data.profile.last_name}
            onChange={handleDataChange}
            placeholder="Lovelace"
            autoComplete="family-name"
            maxLength={64}
          />
          <FormMessage error={errors?.last_name} />
        </div>
      </div>
    </form>
  );
};

export default ProfileForm;
