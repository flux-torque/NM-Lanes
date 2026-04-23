"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Compass, ArrowRight, Mail, KeyRound, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Step = "email" | "otp";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/";

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        shouldCreateUser: true,
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setStep("otp");
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email",
    });

    if (error) {
      setLoading(false);
      setError("Invalid or expired code. Please try again.");
      return;
    }

    // Check if profile needs onboarding
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("first_name")
        .eq("id", user.id)
        .single();

      router.push(profile?.first_name ? next : "/onboarding");
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-black/8 px-8 py-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#0d7377] flex items-center justify-center">
              <Compass className="w-6 h-6 text-white" strokeWidth={1.8} />
            </div>
            <span
              className="text-2xl font-bold tracking-tight text-[#1a1a2e]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Nomad Lanes
            </span>
          </Link>

          {step === "email" ? (
            <>
              <h1 className="text-2xl font-bold text-[#1a1a2e] text-center">
                Welcome back
              </h1>
              <p className="text-[#6b7280] text-sm mt-1.5 text-center">
                Enter your email to receive a sign-in code
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-[#1a1a2e] text-center">
                Check your email
              </h1>
              <p className="text-[#6b7280] text-sm mt-1.5 text-center">
                We sent a 6-digit code to{" "}
                <span className="font-semibold text-[#1a1a2e]">{email}</span>
              </p>
            </>
          )}
        </div>

        {/* Email step */}
        {step === "email" && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#374151] mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] placeholder:text-gray-400 outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !email}
              className="w-full flex items-center justify-center gap-2 bg-[#0d7377] hover:bg-[#0a5f62] disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* OTP step */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#374151] mb-1.5">
                6-digit code
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1a1a2e] placeholder:text-gray-400 outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/15 transition-all tracking-widest font-mono"
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                You can also click the magic link in the email to sign in directly.
              </p>
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full flex items-center justify-center gap-2 bg-[#0d7377] hover:bg-[#0a5f62] disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Verify & Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => { setStep("email"); setOtp(""); setError(null); }}
              className="w-full text-sm text-gray-500 hover:text-[#0d7377] transition-colors py-1"
            >
              ← Use a different email
            </button>
          </form>
        )}
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        By continuing, you agree to our{" "}
        <span className="underline cursor-pointer">Terms</span> and{" "}
        <span className="underline cursor-pointer">Privacy Policy</span>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}
