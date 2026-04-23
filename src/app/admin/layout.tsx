import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";
import { Compass } from "lucide-react";
import { AdminSignOut } from "@/components/admin/AdminSignOut";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/admin/dashboard");

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin, first_name")
    .eq("id", user.id)
    .single<Pick<Profile, "is_admin" | "first_name">>();

  if (!profile?.is_admin) redirect("/");

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 bg-[#1a1a2e] flex flex-col">
        {/* Brand */}
        <div className="px-6 py-6 border-b border-white/8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0d7377] flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-white text-sm font-bold tracking-wide leading-none">Nomad Lanes</p>
              <p className="text-white/40 text-[10px] mt-0.5">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Nav — client component for active state */}
        <AdminNav />

        {/* Footer */}
        <div className="px-4 py-4 border-t border-white/8">
          <p className="text-white/40 text-xs mb-3 truncate">
            {profile?.first_name ?? user.email}
          </p>
          <AdminSignOut />
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-auto">
        {children}
      </main>
    </div>
  );
}
