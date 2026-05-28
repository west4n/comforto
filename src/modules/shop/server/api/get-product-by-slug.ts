import type { Payload } from "payload";

import type { Product } from "@/payload-types";

type Args = {
  payload: Payload;
  slug: string;
};

export const getProductBySlug = async ({
  payload,
  slug,
}: Args): Promise<Product | null> => {
  const { docs } = await payload.find({
    collection: "products",
    where: {
      slug: { equals: slug },
      _status: { equals: "published" },
    },
    depth: 2,
    limit: 1,
  });

  return docs[0] ?? null;
};
