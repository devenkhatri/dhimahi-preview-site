# About page: Certifications & Credentials (approved 2026-12-11)

**Intent:** Show the founder's Anthropic and AWS credentials on the About page, verifiable on Credly.

**Goals:** own section directly below "Our Founding Story"; logo, name, issuer, type, issue date, one-line summary and a Credly verify link per card; editable in the CMS.
**Non-goals:** homepage or footer changes; fetching from Credly at build or run time.
**Anti-goal:** calling the AWS training badge a certification.

**Approaches:**
- A (picked): own section. Visible, room for text, still clearly the founder's.
- B: badge row inside the founder card. Subtler, easy to miss under the long story.

**Design:** data in `content/pages/about.yml` under `certifications` (heading, intro, items); mapped in `src/lib/cms-content.ts`; rendered by `src/app/about/page.tsx`; field added to `public/admin/config.yml` and `config.local.yml`; badge images saved to `public/uploads/certifications/`. With no items, the section is not rendered.

**Left to the builder:** styling, matching the existing About page. Nothing else.

**Revision, same day:** owner added two expired certifications (Contentful, AWS Cloud Practitioner). Cards show the issue date only, never validity or expiry.
