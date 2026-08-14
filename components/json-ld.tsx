/**
 * Renders a schema.org object as a JSON-LD script tag.
 *
 * `dangerouslySetInnerHTML` rather than JSX children: React escapes text
 * children (turning `<` into `<` would be fine, but leaving JSON as a
 * child risks it being treated as a hydration mismatch target). Using
 * `JSON.stringify` output directly in `dangerouslySetInnerHTML` is the pattern
 * Next.js itself documents for structured data.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
