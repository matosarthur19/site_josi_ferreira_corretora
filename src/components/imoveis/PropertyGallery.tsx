"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PropertyGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div>
      <div className="relative overflow-hidden rounded-[14px]" ref={emblaRef}>
        <div className="flex">
          {images.map((image, index) => (
            <div key={image} className="relative aspect-[4/3] min-w-0 flex-[0_0_100%]">
              <Image
                src={image}
                alt={`${title} - foto ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Foto anterior"
          onClick={() => emblaApi?.scrollPrev()}
          className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-graphite transition-colors hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Próxima foto"
          onClick={() => emblaApi?.scrollNext()}
          className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-graphite transition-colors hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`Ver foto ${index + 1}`}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`relative aspect-square overflow-hidden rounded-[10px] border transition-colors ${
              selected === index ? "border-gold" : "border-transparent"
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="120px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
