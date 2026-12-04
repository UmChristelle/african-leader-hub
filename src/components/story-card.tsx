"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, UserRound } from "lucide-react";
import { cloudinaryCardUrl, cloudinaryFullUrl } from "@/lib/cloudinary-card";

export function PortraitContain({ url, name, sizes }: { url?: string | null; name: string; sizes: string }) {
  const full = url ? cloudinaryFullUrl(url) : "";
  const backdrop = url ? cloudinaryCardUrl(url, 480) : "";
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-200">
      {url ? (
        <>
          <Image src={backdrop || full} alt="" fill aria-hidden sizes={sizes} className="scale-110 object-cover blur-xl brightness-75" />
          <Image src={full} alt={name} fill sizes={sizes} loading="lazy" className="object-contain object-center transition duration-300 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
        </>
      ) : (
        <span className="flex h-full w-full items-center justify-center text-stone-400">
          <UserRound className="size-10" aria-hidden />
          <span className="sr-only">{name}</span>
        </span>
      )}
    </div>
  );
}

export function StoryCardGrid({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return (
    <div className={compact ? "mx-auto grid w-full max-w-[1116px] grid-cols-2 items-stretch gap-3 md:grid-cols-3 xl:grid-cols-4" : "grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
      {children}
    </div>
  );
}

export function StoryCard({
  index,
  name,
  business,
  summary,
  location,
  sector,
  result,
  photoUrl,
  href,
  compact = false,
}: {
  index: number;
  name: string;
  business?: string;
  summary?: string;
  location?: string;
  sector?: string;
  result?: string;
  photoUrl?: string | null;
  href?: string | null;
  compact?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const sizes = compact ? "(min-width: 1280px) 270px, (min-width: 768px) 33vw, 50vw" : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw";
  const body = (
    <>
      <div className="relative">
        <PortraitContain url={photoUrl} name={name} sizes={sizes} />
        {sector ? (
          <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-stone-800">{sector}</span>
        ) : null}
        {result ? (
          <span className="absolute bottom-3 left-3 max-w-[85%] truncate rounded-full bg-[#8B4513] px-2.5 py-1 text-[11px] font-medium text-white">{result}</span>
        ) : null}
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-3" : "p-4"}`}>
        <h3 className={compact ? "text-sm font-semibold leading-tight text-stone-900" : "font-semibold text-stone-900"}>{name}</h3>
        {business ? <p className={`mt-1 font-medium text-[#8B4513] ${compact ? "text-xs" : "text-sm"}`}>{business}</p> : null}
        {summary ? <p className={`mt-2 text-stone-600 ${compact ? "line-clamp-3 text-xs leading-5" : "line-clamp-4 text-sm leading-6"}`}>{summary}</p> : null}
        {location ? (
          <p className="mt-2 flex items-center gap-1 text-xs text-stone-500">
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            <span>{location}</span>
          </p>
        ) : null}
        {href ? (
          <span className="mt-auto inline-flex items-center pt-3 text-sm font-medium text-[#8B4513]">
            Read story
            <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" aria-hidden>→</span>
          </span>
        ) : null}
      </div>
    </>
  );
  const className = `group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4513] motion-reduce:transform-none motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"}`;
  return (
    <div ref={ref} className="h-full" style={{ transitionDelay: `${Math.min(index, 8) * 70}ms` }}>
      {href ? (
        <Link href={href} className={className} style={{ transitionDelay: `${Math.min(index, 8) * 70}ms` }}>
          {body}
        </Link>
      ) : (
        <article className={className} style={{ transitionDelay: `${Math.min(index, 8) * 70}ms` }}>{body}</article>
      )}
    </div>
  );
}

const headerTints = ["bg-[#f3e6d8]", "bg-[#e7efe6]", "bg-[#efe4dc]", "bg-[#f7efe4]"];

function CirclePhoto({ url, name }: { url?: string | null; name: string }) {
  const source = url ? cloudinaryFullUrl(url) : "";
  return (
    <div className="relative size-[120px] overflow-hidden rounded-full border-4 border-white bg-stone-200">
      {source ? (
        <Image src={source} alt={name} fill sizes="120px" loading="lazy" className="object-cover object-top" />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-stone-500">
          <UserRound className="size-10" aria-hidden />
          <span className="sr-only">{name}</span>
        </span>
      )}
    </div>
  );
}

export function CircleStoryCard({
  index,
  label,
  name,
  business,
  summary,
  sector,
  photoUrl,
  href,
}: {
  index: number;
  label: string;
  name: string;
  business?: string;
  summary?: string;
  sector?: string;
  photoUrl?: string | null;
  href?: string | null;
}) {
  const card = (
    <article className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div className={`relative h-36 ${headerTints[index % headerTints.length]}`}>
        <div className="flex items-start justify-between gap-3 px-4 pt-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B4513]">{label}</span>
          {sector ? <span className="max-w-[55%] truncate rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-stone-800">{sector}</span> : null}
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <CirclePhoto url={photoUrl} name={name} />
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-16 text-center">
        <h3 className="text-[22px] font-bold leading-tight text-stone-900">{name}</h3>
        {business ? <p className="mt-1 text-sm font-semibold text-[#8B4513]">{business}</p> : null}
        {summary ? <p className="mt-3 line-clamp-4 text-[15px] leading-[1.6] text-stone-700">{summary}</p> : null}
        {href ? (
          <span className="mt-auto pt-5">
            <span className="inline-flex items-center justify-center rounded-full border border-[#8B4513] px-4 py-2 text-sm font-semibold text-[#8B4513] group-hover:bg-[#8B4513] group-hover:text-white">
              Read story
            </span>
          </span>
        ) : null}
      </div>
    </article>
  );
  if (!href) return card;
  return (
    <Link href={href} className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4513]">
      {card}
    </Link>
  );
}

