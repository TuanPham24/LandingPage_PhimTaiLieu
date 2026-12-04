import Image from "next/image";
import { organizer } from "@/lib/content";
import { cn } from "./ui";

/** VTV Nam Bộ | VTV College lockup, no plate: the white-outlined logos sit straight on dark backgrounds. */
export function OrganizerLogos({ priority, className }: { priority?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 py-1.5 sm:gap-4", className)}>
      {organizer.logos.map((u, i) => (
        <span key={u.name} className="flex items-center gap-3 sm:gap-4">
          {i > 0 && <span aria-hidden className="h-7 w-px bg-white/30" />}
          <Image src={u.logo} alt={u.name} width={u.width} height={u.height} priority={priority} className={cn(u.h, "w-auto")} />
        </span>
      ))}
    </span>
  );
}
