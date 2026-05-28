import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { ru } from "@payloadcms/translations/languages/ru";
import { en } from "@payloadcms/translations/languages/en";
import { ecommercePlugin } from "@payloadcms/plugin-ecommerce";
import { seoPlugin } from "@payloadcms/plugin-seo";

import {
  adminOnlyFieldAccess,
  adminOrPublishedStatus,
  isAdmin,
  isAuthenticated,
  isCustomer,
  isDocumentOwner,
} from "./payload/access/ecommerce";

import { productsCollectionOverride } from "./modules/shop/payload/products.override";

import { Users, Media } from "./payload/collections";
import { Header } from "./modules/main/payload/header.global";
import { Pages } from "./modules/pages/payload/pages.collection";
import { Footer } from "./modules/main/payload/footer.global";
import { PortfolioProjects } from "./modules/portfolio/payload/portfolio-projects.collection";
import { Categories } from "./modules/categories/payload/categories.collection";
import { yookassaAdapter } from "./modules/shop/payments/yookassa";
import { ordersCollectionOverride } from "./modules/shop/payload/orders.override";
import { transactionsCollectionOverride } from "./modules/shop/payload/transactions.override";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    supportedLanguages: { ru, en },
    fallbackLanguage: "ru",
  },
  collections: [Users, Media, Categories, Pages, PortfolioProjects],
  globals: [Header, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || "",
    },
  }),
  sharp,
  plugins: [
    ecommercePlugin({
      access: {
        adminOnlyFieldAccess,
        adminOrPublishedStatus,
        isAdmin,
        isAuthenticated,
        isCustomer,
        isDocumentOwner,
      },
      customers: {
        slug: "users",
      },
      products: {
        variants: true,
        productsCollectionOverride,
      },
      orders: {
        ordersCollectionOverride,
      },
      transactions: {
        transactionsCollectionOverride,
      },
      currencies: {
        defaultCurrency: "RUB",
        supportedCurrencies: [
          {
            code: "RUB",
            label: "Российский рубль",
            symbol: "₽",
            decimals: 0,
            symbolDisplay: "symbol",
          },
        ],
      },
      payments: {
        paymentMethods: [
          yookassaAdapter({
            shopId: process.env.YOOKASSA_SHOP_ID,
            secretKey: process.env.YOOKASSA_SECRET_KEY,
          }),
        ],
      },
    }),
    seoPlugin({
      collections: ["pages", "portfolioProjects"],
      uploadsCollection: "media",
      tabbedUI: true,
      generateTitle: ({ doc }) => {
        return doc?.title ? `${doc.title} | Comforto` : "Comforto";
      },
      generateDescription: ({ doc }) => {
        return doc?.description || "";
      },
      generateURL: ({ doc }) => {
        const baseUrl =
          process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";

        if (!doc?.slug || doc.slug === "main") {
          return baseUrl;
        }

        return `${baseUrl}/${doc.slug}`;
      },
    }),
  ],
});
