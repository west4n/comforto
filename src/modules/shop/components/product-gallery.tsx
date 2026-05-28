"use client";

import Image from "next/image";
import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { Media } from "@/payload-types";

export interface ProductGalleryProps {
  gallery: Media[];
  productTitle: string;
}

export function ProductGallery({ gallery, productTitle }: ProductGalleryProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selected, setSelected] = React.useState(0);
  const thumbRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelected(api.selectedScrollSnap());

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  React.useLayoutEffect(() => {
    if (gallery.length <= 1) return;
    const el = thumbRefs.current[selected];
    el?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [gallery.length, selected]);

  const scrollTo = React.useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api],
  );

  if (gallery.length === 0) return null;

  const canLoop = gallery.length > 1;

  return (
    <div className="min-w-0 w-full max-w-lg">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: canLoop }}
        className="w-full min-w-0"
      >
        <CarouselContent className="ml-0">
          {gallery.map((media) => (
            <CarouselItem key={media.id} className="basis-full pl-0">
              <div className="relative h-115 w-full overflow-hidden rounded-[12px] bg-[#EFEBE2]">
                {media.url && (
                  <Image
                    src={media.url}
                    alt={media.alt || productTitle}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) calc(100vw - 24px), 512px"
                    priority={gallery[0]?.id === media.id}
                  />
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {gallery.length > 1 && (
          <>
            <CarouselPrevious
              className="top-1/2 left-2 z-10 size-9 -translate-y-1/2 border border-[#EADBCC] bg-white/90 shadow-sm active:-translate-y-1/2! focus-visible:-translate-y-1/2! disabled:opacity-30"
              variant="outline"
            />
            <CarouselNext
              className="top-1/2 right-2 z-10 size-9 -translate-y-1/2 border border-[#EADBCC] bg-white/90 shadow-sm active:-translate-y-1/2! focus-visible:-translate-y-1/2! disabled:opacity-30"
              variant="outline"
            />
          </>
        )}
      </Carousel>

      {gallery.length > 1 && (
        <div className="mt-4 w-full min-w-0 max-w-lg overflow-x-auto overscroll-x-contain rounded-[12px]">
          <div className="inline-flex w-max flex-nowrap gap-0">
            {gallery.map((media, index) => (
              <button
                ref={(node) => {
                  thumbRefs.current[index] = node;
                }}
                key={media.id}
                type="button"
                onClick={() => scrollTo(index)}
                aria-current={selected === index}
                className={cn(
                  "relative h-31.25 w-32 shrink-0 overflow-hidden bg-[#EFEBE2] transition-opacity",
                  selected === index ? "opacity-100" : "opacity-45",
                )}
              >
                {media.url && (
                  <Image
                    src={media.url}
                    alt={media.alt || productTitle}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
