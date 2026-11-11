import Link from "next/link";

export interface Crumb {
  label: string;
  href: string;
}

const SITE_URL = "https://jimsslodging.com";

// Deterministic component (not AI-authored) so BreadcrumbList JSON-LD always
// matches the visible trail exactly, per spec section 38.
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        backgroundColor: "#F8F5F0",
        borderBottom: "1px solid #ECE6D9",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol
        className="mx-auto w-full max-w-6xl flex flex-wrap items-center gap-2 px-4 py-3 md:px-8"
        style={{
          fontFamily: "Jost, sans-serif",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
        }}
      >
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden="true" style={{ color: "#C9A96E" }}>
                /
              </span>
            )}
            {i === items.length - 1 ? (
              <span aria-current="page" style={{ color: "#222222", fontWeight: 600 }}>
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="transition-colors hover:text-[#C9A96E]"
                style={{
                  color: "#6b6b64",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "32px",
                }}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
