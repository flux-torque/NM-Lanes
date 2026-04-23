import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/auth/ProfileForm";

export const metadata: Metadata = {
  title: "My Profile — Nomad Lanes",
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/profile");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <main className="min-h-screen bg-[#f9f5f0]">
      <div className="bg-[#1a1a2e] pt-32 pb-16 px-4 sm:px-[13%]">
        <h1
          className="text-white text-4xl sm:text-5xl font-semibold leading-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          My Profile
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3">
          Manage your personal details and avatar.
        </p>
      </div>

      <div className="px-4 sm:px-[13%] py-12">
        <div className="max-w-xl bg-white rounded-3xl shadow-sm px-8 py-10">
          <ProfileForm
            userId={user.id}
            email={user.email ?? ""}
            initialProfile={profile}
          />
        </div>
      </div>
    </main>
  );
}
