import type { AnySchema } from '../types';

interface JsonLdProps {
  schema: AnySchema | AnySchema[];
}

/**
 * JsonLd Component
 *
 * Renders JSON-LD structured data for search engines and AI systems.
 * Accepts a single schema or an array of schemas.
 */
export function JsonLd({ schema }: JsonLdProps) {
  const schemaString = JSON.stringify(schema);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schemaString }}
    />
  );
}
