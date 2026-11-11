import Section from "@/components/Section";

export default function QuickAnswer({ children }: { children: React.ReactNode }) {
  return (
    <Section background="white" paddingSize="sm" maxWidth="xl">
      <div
        style={{
          borderLeft: "4px solid #C9A96E",
          backgroundColor: "#F8F5F0",
          borderRadius: "0.25rem",
          padding: "1.25rem 1.5rem",
        }}
      >
        <p
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#C9A96E",
            fontWeight: 600,
            marginBottom: "0.5rem",
          }}
        >
          Quick Answer
        </p>
        <p
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "0.95rem",
            color: "#222222",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {children}
        </p>
      </div>
    </Section>
  );
}
