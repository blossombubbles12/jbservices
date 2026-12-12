import Image from "next/image";
import { brandPhotography } from "@/lib/detail-topics";

const photos = [
  brandPhotography.yard,
  brandPhotography.dock,
  { src: "/images/yard.webp", alt: "Illustrative lineup of road freight tractors and trailers", caption: "Tractor and trailer configurations." },
  brandPhotography.jobsite,
];

export function FleetGallery({ expanded = false }: { expanded?: boolean }) {
  const selection = expanded ? photos : photos.slice(0, 3);

  return (
    <div className={`fleet-gallery${expanded ? " fleet-gallery-expanded" : ""}`}>
      {selection.map(({ src, alt, caption }) => (
        <figure key={src}>
          <div className="photo fleet-gallery-photo">
            <Image src={src} alt={alt} fill sizes={expanded ? "(max-width: 680px) 100vw, 50vw" : "(max-width: 680px) 100vw, 33vw"} />
          </div>
          <figcaption className="photo-caption">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
