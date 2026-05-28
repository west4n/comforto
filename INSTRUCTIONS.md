# Project Instructions

Use this file as context when continuing work in a new chat.

## Language

- Answer the user in Russian.
- Work step by step: give one small step, wait for the user to do it, then continue.
- When working with Payload CMS, use the local Payload skill/reference first when needed.
- Do not guess plugin APIs. For Payload plugins, check installed package types/docs or Context7 before giving implementation steps.

## Current Goal

The project is a Payload CMS + Next.js site for a designer furniture mini-shop.

The site is built as a block-based page builder:

- Editors create pages in Payload.
- Each page has a `layout` field with reusable blocks.
- Next.js renders blocks through `RenderBlocks`.
- Some pages are CMS pages, while shop/product pages can be dedicated routes later.

## Architecture

The project follows an FSD-inspired structure:

```txt
src/
  app/
    (frontend)/
      page.tsx
      [slug]/page.tsx
      layout.tsx
      globals.css
    (payload)/
      ...

  modules/
    main/
      blocks/
        hero/
          payload.ts
          view.tsx
          index.ts
        why-choose-us/
          payload.ts
          view.tsx
          slider.tsx
          index.ts
      components/
      layouts/
      payload/
      server/

    pages/
      payload/
        pages.collection.ts
      lib/
        render-blocks.tsx
      server/
        api/
      views/
      index.ts

    shop/
      blocks/
        featured-products/
          payload.ts
          view.tsx
          index.ts
      payload/
        products.override.ts

  payload/
    access/
      ecommerce.ts
    collections/
      media.collection.ts
      users.collection.ts
      index.ts

  shared/
    lib/
```

## Existing Blocks

### Hero

Path:

```txt
src/modules/main/blocks/hero/
```

Exports:

```ts
export { HeroBlock } from './payload'
export { Hero } from './view'
```

### Featured Products

Path:

```txt
src/modules/shop/blocks/featured-products/
```

Uses Payload ecommerce `products` collection.

Important product fields added through override:

- `title`
- `slug`
- `image`
- `shortDescription`
- `isNew`
- `isPopular`
- `priceInRUB`

### Why Choose Us

Path:

```txt
src/modules/main/blocks/why-choose-us/
```

Fields:

- `heading`
- `description`
- `items[]`
  - `icon` upload relation to `media`
  - `title`
  - `description`
- `slides[]`
  - `image` upload relation to `media`

The right image area is a shadcn carousel wrapper in `slider.tsx`.

## Payload Collections / Globals

### Pages

Path:

```txt
src/modules/pages/payload/pages.collection.ts
```

Current `layout` blocks include:

```ts
blocks: [HeroBlock, FeaturedProductsBlock, WhyChooseUsBlock]
```

When adding a new block, import the block config here and add it to the `blocks` array.

### Header Global

Path:

```txt
src/modules/main/payload/header.global.ts
```

Used for navbar content.

### Ecommerce Plugin

The official `@payloadcms/plugin-ecommerce` is installed and connected.

Important notes:

- Do not create a separate custom `Products` collection.
- Product fields are extended through:

```txt
src/modules/shop/payload/products.override.ts
```

- Currency is configured as RUB in `payload.config.ts`.
- The plugin creates products, carts, orders, transactions, addresses, variants, variant types, and variant options.
- The plugin is beta; check installed package types before changing config.

## Adding A New Section Block

Use this process.

### 1. Choose Module

Put the block where it belongs:

- General main page marketing sections: `src/modules/main/blocks/<block-name>/`
- Shop-specific sections: `src/modules/shop/blocks/<block-name>/`
- Universal CMS/page sections: consider `src/modules/pages/blocks/<block-name>/`

### 2. Create Payload Config

Create:

```txt
src/modules/<module>/blocks/<block-name>/payload.ts
```

Example:

```ts
import type { Block } from 'payload'

export const ExampleBlock: Block = {
  slug: 'example',
  interfaceName: 'ExampleBlock',
  labels: {
    singular: 'Example',
    plural: 'Examples',
  },
  fields: [
    {
      name: 'heading',
      label: 'Заголовок',
      type: 'text',
      required: true,
    },
  ],
}
```

### 3. Create Index Export

Create:

```txt
src/modules/<module>/blocks/<block-name>/index.ts
```

Example:

```ts
export { ExampleBlock } from './payload'
```

Later, after creating the view:

```ts
export { ExampleBlock } from './payload'
export { Example } from './view'
```

### 4. Register Block In Pages

Update:

```txt
src/modules/pages/payload/pages.collection.ts
```

Import the new block config and add it:

```ts
blocks: [HeroBlock, FeaturedProductsBlock, WhyChooseUsBlock, ExampleBlock]
```

Then run:

```bash
pnpm generate:types
```

Confirm the generated interface appears in:

```txt
src/payload-types.ts
```

### 5. Create View

Create:

```txt
src/modules/<module>/blocks/<block-name>/view.tsx
```

Use the generated type:

```tsx
import type { ExampleBlock } from '@/payload-types'

export const Example = (props: ExampleBlock) => {
  return <section>{props.heading}</section>
}
```

For upload fields, resolve relationships safely:

```tsx
const image = typeof props.image === 'object' ? props.image : null
```

### 6. Register View In RenderBlocks

Update:

```txt
src/modules/pages/lib/render-blocks.tsx
```

Add import and switch case:

```tsx
case 'example':
  return <Example key={block.id || index} {...block} />
```

### 7. Verify

Run:

```bash
pnpm generate:types
pnpm lint
```

Then add the block in Payload admin to the `main` page and check frontend/live preview.

## Styling Patterns

- Use Tailwind classes.
- Existing design uses:
  - `max-w-[1400px]` for large outer sections.
  - `max-w-[1120px]` for inner content.
  - Background: `#f8f7f3`.
  - Heading color token: `text-foreground-heading`.
  - Accent color often: `#8D7963`.
- For `next/image` with `fill`, parent must be `relative`.
- For images or buttons visually escaping a card background, use a `relative` parent and absolutely position the visual element.
- If active button animations conflict with absolute positioning transforms, put positioning classes on a wrapper `div`, not on the `Button`.

## Current Workflow Preference

The user prefers:

1. Agent gives one step.
2. User implements it.
3. Agent checks and gives the next step.

Do not edit files yourself unless the user explicitly asks you to switch to implementation mode and make changes.

By default, behave like a step-by-step mentor:

- Give the next small instruction in chat.
- Wait for the user to say "готово" or share an error.
- Then inspect/check and give the next step.
- Do not dump a full multi-file implementation unless the user explicitly asks.
