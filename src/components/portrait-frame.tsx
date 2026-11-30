import Image from "next/image";
import { cloudinaryCardUrl } from "@/lib/cloudinary-card";

export function portraitInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function PortraitFrame({
  url,
  name,
  videoUrl,
  sizes,
  priority = false,
  videoControls = false,
  videoMuted = true,
}: {
  url?: string | null;
  name: string;
  videoUrl?: string | null;
  sizes: string;
  priority?: boolean;
  videoControls?: boolean;
  videoMuted?: boolean;
}) {
  const source = url ? cloudinaryCardUrl(url) : "";
  const initials = portraitInitials(name);
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f6efe8]">
      {videoUrl ? (
        <video
          src={videoUrl}
          controls={videoControls}
          muted={videoMuted}
          playsInline
          preload="metadata"
          aria-label={`${name} story video`}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : source ? (
        <Image
          src={source}
          alt={name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <span className="grid size-20 place-items-center rounded-full bg-white text-xl font-semibold text-[#8B4513] shadow-sm">
            {initials}
          </span>
        </div>
      )}
    </div>
  );
}
