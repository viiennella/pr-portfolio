# Tevin Windsor / PR Consultancy Portfolio

Editorial portfolio for an independent PR consultant based in Sri Lanka.

## Stack

- Next.js 16.5.x App Router
- React 19
- TypeScript strict mode
- Tailwind CSS v4
- GSAP for the restrained Rewrite headline stroke
- Next Image, Metadata API, JSON-LD and generated Open Graph artwork
- Server Action contact form with Zod, Cloudflare Turnstile, Upstash rate limiting and Resend

## Local development

```bash
pnpm install
pnpm dev
```

## Verification

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm build:analyze
```

## Environment

Copy the following into `.env.local` and supply real production values before deployment:

```env
NEXT_PUBLIC_SITE_URL=https://[YOUR-DOMAIN]
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
TURNSTILE_EXPECTED_HOSTNAME=

UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=

GOOGLE_SITE_VERIFICATION=
BING_SITE_VERIFICATION=
```

The contact form will not send messages until Turnstile, Upstash and Resend are configured.

## Motion and components

The paper grain uses the free React Bits `Noise` component, installed as editable TypeScript source in `src/components/effects/Noise.tsx`. It is configured as a static low-opacity texture (`fps={0}`) and adds no runtime package dependency. Source: https://reactbits.dev/animations/noise.

`components.json` is configured for shadcn and the React Bits TS-TW registry. Components are committed as local source so their dependencies and behaviour remain under project control.

## Content and media

- `src/data/site.ts`: identity, domain, location, services and contact details.
- `src/data/case-studies.ts`: case-study publishing model and evidence fields.
- `src/content/concepts.ts`: original six illustrative strategy exercises.
- `src/content/posts.ts`: draft/sample insight articles. Samples are excluded from production until their status is explicitly changed to `published`.
- `public/images`: supplied image assets. Review copyright, file signatures, dimensions and alt text before production use.

Do not change an illustrative study to verified work without evidence and permission. Off-the-record notes must be client-cleared before they are added.

## Route migration

The previous `/concepts`, `/concepts/[slug]`, `/writing`, `/writing/[slug]` and `/record` routes redirect to the new `/work`, `/insights` and `/about` routes.

## Launch checklist

1. Replace the placeholder domain and confirm the public contact email.
2. Add approved biography, real social URLs and current CV.
3. Clear all existing photographs and video for public use; re-encode any assets whose file extensions do not match their actual formats.
4. Add real client case studies only with publication approval; provide source, date and methodology for every metric.
5. Configure contact delivery and test a real enquiry end to end.
6. Submit the sitemap to Search Console and Bing Webmaster Tools.
7. Complete the Google Business Profile, consistent business/contact references and relevant Sri Lankan media backlinks.
8. Publish insights only after editorial review and factual verification.
