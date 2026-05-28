import type { Media, Product } from "@/payload-types";

export const resolveCategory = (category: Product["category"]) => {
  return typeof category === "object" ? category : null;
};

export const formatPrice = (price?: number | null): string | null => {
  if (price === null || price === undefined) return null;

  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(price);
};

const getMedia = (input: unknown): Media | null => {
  if (typeof input !== "object" || input === null) return null;

  if (!("url" in input)) return null;

  const url = (input as { url?: unknown }).url;

  if (typeof url !== "string" || url.length === 0) return null;

  return input as Media;
};

export const buildGallery = (product: Product): Media[] => {
  const primary = getMedia(product.image);

  const rest =
    product.gallery
      ?.map((item) => getMedia(item.image))
      .filter((media): media is Media => Boolean(media)) ?? [];

  return (
    primary ? [primary, ...rest.filter((m) => m.id !== primary.id)] : rest
  ).filter((media) => typeof media.url === "string" && media.url.length > 0);
};
