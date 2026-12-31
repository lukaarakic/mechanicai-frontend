import type { Metadata } from "next";
import { Check } from "lucide-react";
import Field from "@/app/components/ui/Field";
import { getUser } from "@/app/lib/get-user";
import Avatar from "@/app/components/ui/Avatar";
import Section from "../../../components/ui/Section";
import ProfileForm from "./components/ProfileForm";
import ChangePasswordForm from "./components/ChangePasswordForm";
import DeleteAccount from "./components/DeleteAccount";
import PreferencesForm from "./components/PreferencesForm";

export const metadata: Metadata = {
  title: "Account Settings",
  description: "Update your profile, password, and account preferences.",
};

const AccountSettings = async () => {
  const user = await getUser();

  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-4 pb-6">
        <Avatar src={user.avatar} name={user.first_name} size={56} />
        <div className="min-w-0 wrap-anywhere">
          <h2 className="section-heading text-3xl">
            {user?.first_name} {user?.last_name}
          </h2>
          <p className="mt-1 text-base text-ink-muted">{user?.email}</p>
        </div>
      </header>

      <Section title="Profile" description="Update your display name.">
        <ProfileForm user={user} />
      </Section>

      <Section title="Email address" description="Your login email address.">
        <Field
          type="email"
          name="email"
          defaultValue={user.email}
          aria-label="Email address"
          disabled
        />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
          <span className="inline-flex items-center gap-1 rounded-sm bg-success-bg px-2 py-1 font-bold text-success">
            <Check className="size-4" aria-hidden />
            Verified
          </span>
          <p className="text-ink-muted">Contact support to change your email.</p>
        </div>
      </Section>

      <Section
        title="Preferences"
        description="Used in new diagnoses. Set your country to get repair prices for where you live."
      >
        <PreferencesForm
          distanceUnit={user.distance_unit}
          country={user.country ?? ""}
        />
      </Section>

      <Section title="Password" description="Change your account password.">
        <ChangePasswordForm />
      </Section>

      <Section title="Delete account">
        <DeleteAccount />
      </Section>
    </div>
  );
};

export default AccountSettings;
