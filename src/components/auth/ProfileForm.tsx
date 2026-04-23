"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";
import { AvatarPicker } from "@/components/auth/AvatarPicker";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";

interface ProfileFormProps {
  userId: string;
  email: string;
  initialProfile: Profile | null;
}

export function ProfileForm({ userId, email, initialProfile }: ProfileFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState(initialProfile?.first_name ?? "");
  const [lastName, setLastName] = useState(initialProfile?.last_name ?? "");
  const [city, setCity] = useState(initialProfile?.city ?? "");
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatar_url ?? "");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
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
      setError("Failed to save. Please try again.");
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email (read-only) */}
      <div>
        <label className="block text-sm font-medium text-[#374151] mb-1.5">
          Email address
        </label>
        <input
          type="email"
          value={email}
          disabled
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-400 bg-gray-50 cursor-not-allowed"
        />
        <p className="text-xs text-gray-400 mt-1">Email cannot be changed.</p>
      </div>

      {/* Avatar */}
      <AvatarPicker
        value={avatarUrl}
        onChange={setAvatarUrl}
        userId={userId}
      />

      {/* Name */}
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
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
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
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#374151] mb-1.5">City</label>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="New Delhi"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-2.5">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading || !firstName.trim()}
        className="w-full flex items-center justify-center gap-2 bg-[#0d7377] hover:bg-[#0a5f62] disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : saved ? (
          <>
            <Check className="w-4 h-4" />
            Saved!
          </>
        ) : (
          "Save changes"
        )}
      </button>
    </form>
  );
}
