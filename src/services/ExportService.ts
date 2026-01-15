import { WebsiteStructure } from './WebsiteBuilderService';

export class ExportService {
  static generateCode(structure: WebsiteStructure, format: 'html' | 'react' | 'nextjs' = 'html'): Promise<Buffer> {
    // In a real app, this would use templates to generate actual code.
    // For now, we return a mocked ZIP buffer (text content representing a zip).

    console.log(`Exporting website to ${format}...`);

    const mockContent = `
      Project: ${structure.meta.title}
      Format: ${format}
      Pages: ${structure.pages.map(p => p.slug).join(', ')}
    `;

    return Promise.resolve(Buffer.from(mockContent));
  }
}
