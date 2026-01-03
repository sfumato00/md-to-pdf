import { describe, it, expect } from 'vitest';
import { extractTitleFromMarkdown } from '../../src/lib/markdown-converter';

describe('extractTitleFromMarkdown', () => {
  it('should extract title from H1 header', () => {
    const markdown = '# My Title\nSome content';
    expect(extractTitleFromMarkdown(markdown)).toBe('My Title');
  });

  it('should extract title from H1 header with extra spaces', () => {
    const markdown = '#    Spaced Title   \nContent';
    expect(extractTitleFromMarkdown(markdown)).toBe('Spaced Title');
  });

  it('should sanitize invalid filename characters', () => {
    const markdown = '# Title/With\\Invalid:Chars?\nContent';
    expect(extractTitleFromMarkdown(markdown)).toBe('TitleWithInvalidChars');
  });

  it('should return null if no H1 header found', () => {
    const markdown = '## Subheader\nContent';
    expect(extractTitleFromMarkdown(markdown)).toBeNull();
  });

  it('should return null for empty string', () => {
    expect(extractTitleFromMarkdown('')).toBeNull();
  });
});
