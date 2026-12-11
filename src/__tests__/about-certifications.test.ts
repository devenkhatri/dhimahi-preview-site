import fs from 'fs';
import path from 'path';
import { getCMSAboutContent } from '@/lib/cms-content';

// remark is ESM-only and the about loader never calls it
jest.mock('remark', () => ({ remark: jest.fn() }));
jest.mock('remark-html', () => jest.fn());

describe('About page certifications', () => {
  const items = getCMSAboutContent().certifications?.items ?? [];

  it('labels each credential with the type Credly gives it', () => {
    expect(items.map((item) => item.type)).toEqual(['Certification', 'Training badge', 'Certification', 'Certification']);
  });

  it('links each credential to Credly and ships its badge image', () => {
    expect(items).toHaveLength(4);
    for (const item of items) {
      expect(item.verifyUrl).toMatch(/^https:\/\/www\.credly\.com\/badges\//);
      expect(fs.existsSync(path.join(process.cwd(), 'public', item.image!))).toBe(true);
    }
  });
});
