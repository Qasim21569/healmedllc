import { jsonLdScript } from "@/lib/jsonld";

/** A JSON-LD <script>, serialised safely (see `jsonLdScript`). */
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />
  );
}
