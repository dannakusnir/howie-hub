/**
 * schema.org Service offered by Howie. The Person entity itself is declared
 * site-wide in StructuredData; this links the service back to it by name.
 */
export default function ServiceSchema({
  name,
  serviceType,
  description,
  path,
  areaServed,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areaServed: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `https://howiezales.com${path}`,
    areaServed,
    provider: {
      "@type": "Person",
      name: "Howie Zales",
      url: "https://howiezales.com",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
