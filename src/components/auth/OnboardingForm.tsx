"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowRight } from "lucide-react";
import { AvatarPicker } from "@/components/auth/AvatarPicker";
import { createClient } from "@/lib/supabase/client";

interface OnboardingFormProps {
  userId: string;
  defaultAvatarUrl?: string;
}

export function OnboardingForm({ userId, defaultAvatarUrl = "" }: OnboardingFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [city, setCity] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(defaultAvatarUrl);
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!firstName.trim()) { setError("First name is required"); return; }

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error: upsertError } = await supabase
      .from("profiles")
      .upsert({
        id: userId,
        first_name: firstName.trim(),
        last_name: lastName.trim() || null,
        city: city.trim() || null,
        avatar_url: avatarUrl || null,
      });

    setLoading(false);

    if (upsertError) {
      setError("Something went wrong. Please try again.");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Avatar picker */}
      <AvatarPicker
        value={avatarUrl}
        onChange={setAvatarUrl}
        userId={userId}
        onUploadStart={() => setUploadLoading(true)}
        onUploadEnd={() => setUploadLoading(false)}
      />

      {/* Name + city */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-[#374151] mb-1.5">
            First name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Aryan"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] placeholder:text-gray-400 outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#374151] mb-1.5">
            Last name
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Gangwar"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] placeholder:text-gray-400 outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#374151] mb-1.5">
          City
        </label>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="New Delhi"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] placeholder:text-gray-400 outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-2.5">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading || uploadLoading || !firstName.trim()}
        className="w-full flex items-center justify-center gap-2 bg-[#0d7377] hover:bg-[#0a5f62] disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Let&apos;s go
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
