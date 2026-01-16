import Link from "next/link";
import { Button } from "@/components/ui/button";
import { User, Menu } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { UserMenu } from "@/components/auth/UserMenu";

export async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary">K-Nomad</span>
        </Link>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Auth Section */}
          {user ? (
            <UserMenu user={user} />
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex gap-1.5"
              asChild
            >
              <Link href="/login">
                <User className="h-4 w-4" />
                로그인
              </Link>
            </Button>
          )}

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">메뉴</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
