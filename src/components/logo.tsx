import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <path d="m3 3 3 9-3 9 19-9Z" />
        <path d="m6 12 16-9" />
      </svg>
      <span className="text-lg font-semibold text-primary">AutoApplyPro</span>
    </div>
  );
}
