"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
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

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-10 lg:px-16">
        <Reveal className="text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">
            Depoimentos
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-graphite sm:text-5xl">
            Quem já encontrou seu imóvel
          </h2>
        </Reveal>

        <div className="mt-16 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="min-w-0 flex-[0_0_100%] px-2">
                <div className="relative rounded-[14px] bg-white px-8 py-12 text-center shadow-sm sm:px-16">
                  <Quote
                    className="absolute left-1/2 top-6 h-16 w-16 -translate-x-1/2 text-gold/10"
                    strokeWidth={1}
                  />
                  <div className="relative flex justify-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="relative mt-6 font-serif text-2xl leading-relaxed text-graphite">
                    “{testimonial.quote}”
                  </p>
                  <div className="relative mt-8 flex items-center justify-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.photo}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-sans text-sm font-semibold text-graphite">
                        {testimonial.name}
                      </p>
                      <p className="font-sans text-xs text-ink/60">{testimonial.city}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              aria-label={`Ver depoimento de ${testimonial.name}`}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                selected === index ? "w-6 bg-gold" : "w-1.5 bg-gold/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
