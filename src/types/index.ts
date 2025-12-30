export interface ConversionOptions {
  theme?: 'github' | 'default';
  sanitize?: boolean;
  enableCodeHighlight?: boolean;
}

export interface PDFGenerationOptions {
  markdown: string;
  filename?: string;
  theme?: 'github' | 'default';
  paperSize?: 'letter' | 'a4';
  marginSize?: 'normal' | 'narrow' | 'wide';
  landscape?: boolean;
}

export interface PDFDimensions {
  paperWidth: number;
  paperHeight: number;
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
}
