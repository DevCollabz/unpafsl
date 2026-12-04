import { MapPin } from "lucide-react";

/**
 * Map link panel. No third-party map iframe is loaded (privacy and speed);
 * the visitor opens OpenStreetMap only if they choose to.
 */
export function MapBox({ query, label, className = "" }: { query: string; label: string; className?: string }) {
  const href = `https://www.openstreetmap.org/search?query=${encodeURIComponent(query)}`;
  return (
    <div className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,var(--color-un-100),var(--color-un-50))] ${className}`}>
      <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-un-800 underline-offset-4 hover:underline">
        <MapPin aria-hidden className="size-4" />
        {label}
      </a>
    </div>
  );
}
