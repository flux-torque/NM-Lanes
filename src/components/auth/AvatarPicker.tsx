"use client";

import { useRef } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";

// 10 preset avatars using DiceBear — no uploads needed
const PRESET_AVATARS = Array.from({ length: 10 }, (_, i) => ({
  key: `preset-${i + 1}`,
  url: `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=NomadLane${i + 1}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`,
}));

interface AvatarPickerProps {
  value: string;
  onChange: (url: string) => void;
  userId: string;
  onUploadStart?: () => void;
  onUploadEnd?: () => void;
}

export function AvatarPicker({
  value,
  onChange,
  userId,
  onUploadStart,
  onUploadEnd,
}: AvatarPickerProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    onUploadStart?.();

    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const path = `${userId}/profile.${file.name.split(".").pop()}`;

      const { error } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true });

      if (error) throw error;

      const { data } = supabase.storage.from("avatars").getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (err) {
      console.error("Avatar upload failed:", err);
    } finally {
      onUploadEnd?.();
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-[#374151]">Choose an avatar</p>

      {/* Preset grid */}
      <div className="grid grid-cols-5 gap-2">
        {PRESET_AVATARS.map((avatar) => (
          <button
            key={avatar.key}
            type="button"
            onClick={() => onChange(avatar.url)}
            className={`relative w-full aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
              value === avatar.url
                ? "border-[#0d7377] scale-95 shadow-md"
                : "border-transparent hover:border-[#0d7377]/40"
            }`}
          >
            <Image
              src={avatar.url}
              alt={`Avatar option ${avatar.key}`}
              fill
              className="object-cover bg-[#f0f4f8]"
              unoptimized
            />
          </button>
        ))}
      </div>

      {/* Upload own */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">or upload your own</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-200 hover:border-[#0d7377]/50 rounded-xl py-3 text-sm text-gray-500 hover:text-[#0d7377] transition-colors"
      >
        <Upload className="w-4 h-4" />
        {value && !value.includes("dicebear") ? "Change photo" : "Upload photo"}
      </button>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Preview of current selection */}
      {value && (
        <div className="flex items-center gap-3 bg-[#f9f5f0] rounded-xl px-3 py-2">
          <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-200">
            <Image
              src={value}
              alt="Selected avatar"
              width={40}
              height={40}
              className="w-full h-full object-cover"
              unoptimized={value.includes("dicebear")}
            />
          </div>
          <p className="text-xs text-gray-500">This is how you&apos;ll appear to others</p>
        </div>
      )}
    </div>
  );
}
