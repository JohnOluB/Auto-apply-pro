"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Card, CardContent } from "@/components/ui/card";

export function SidebarNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex flex-col h-full", isMobile ? "p-4" : "")}>
      {!isMobile && (
        <div className="hidden border-b p-4 md:block">
          <Link href="/dashboard">
            <Logo />
          </Link>
        </div>
      )}
      <div className={cn("flex-1", isMobile ? "grid gap-2 text-lg font-medium" : "p-2")}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
              {
                "bg-muted text-primary": pathname.startsWith(item.href),
              },
              isMobile ? "text-base" : ""
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </div>
      {!isMobile && (
        <div className="mt-auto p-2">
          <Card>
            <CardContent className="p-2 md:p-4">
              <div className="text-sm font-medium">Upgrade to Pro</div>
              <div className="text-xs text-muted-foreground mb-2">
                Unlock all features and get unlimited access to our support team.
              </div>
              <button className="w-full text-sm font-medium bg-primary text-primary-foreground rounded-md py-1.5">
                Upgrade
              </button>
            </CardContent>
          </Card>
        </div>
      )}
    </nav>
  );
}
