import { redirect } from "next/navigation";
import { Compass } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { OnboardingForm } from "@/components/auth/OnboardingForm";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Already onboarded — send to home
  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name")
    .eq("id", user.id)
    .single();

  if (profile?.first_name) redirect("/");

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-3xl shadow-xl shadow-black/8 px-8 py-10">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#0d7377] flex items-center justify-center mb-4">
            <Compass className="w-7 h-7 text-white" strokeWidth={1.8} />
          </div>
          <h1 className="text-2xl font-bold text-[#1a1a2e] text-center"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Welcome aboard
          </h1>
          <p className="text-[#6b7280] text-sm mt-1.5 text-center">
            Set up your profile to get started
          </p>
        </div>

        <OnboardingForm userId={user.id} />
      </div>
    </div>
  );
}
