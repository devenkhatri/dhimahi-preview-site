# About Certifications Implementation Plan

**Goal:** Show four verifiable credentials in their own About page section.
**Spec:** `docs/superpowers/specs/2026-12-11-about-certifications-design.md`
**Constraints:** never label the AWS training badge a certification; no runtime or build-time Credly calls; static export; no commits without the owner's approval.
**Review focus:** no items (section hidden); item without image; unquoted YAML date; CMS save keeps the field.

### Task 1: Certifications section

- [ ] Failing test `src/__tests__/about-certifications.test.ts`: `getCMSAboutContent().certifications.items` has 4 entries with types `Certification` and `Training badge`, https Credly URLs, and image files that exist under `public/`.
- [ ] Types in `src/lib/content.ts`: `Credential { name, issuer, type, issued, summary, image?, verifyUrl }` (dates `YYYY-MM-DD` strings); `AboutContent.certifications?: { title, intro, items: Credential[] }`.
- [ ] Data in `content/pages/about.yml`, mapping in `src/lib/cms-content.ts`, images in `public/uploads/certifications/`.
- [ ] `src/components/Certifications.tsx`, rendered below "Our Founding Story" in `src/app/about/page.tsx`.
- [ ] CMS field in `public/admin/config.yml` and `config.local.yml`.
- [ ] Verify: `npx jest about-certifications`, `npx tsc --noEmit`, view `/about` in a browser.
