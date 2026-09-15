import React from "react";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: "default" | "secondary" | "white" | "dark" | "custom";
  customBackground?: string;
  paddingSize?: "sm" | "md" | "lg" | "xl";
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  centered?: boolean;
  withDivider?: boolean;
  dividerColor?: string;
  as?: React.ElementType;
}

const paddingMap: Record<NonNullable<SectionProps["paddingSize"]>, string> = {
  sm: "py-8 px-4 md:py-12 md:px-6",
  md: "py-12 px-4 md:py-20 md:px-6",
  lg: "py-16 px-4 md:py-28 md:px-8",
  xl: "py-20 px-4 md:py-36 md:px-8",
};

const maxWidthMap: Record<NonNullable<SectionProps["maxWidth"]>, string> = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-6xl",
  "2xl": "max-w-7xl",
  full: "max-w-full",
};

const backgroundMap: Record<
  NonNullable<SectionProps["background"]>,
  string
> = {
  default: "bg-[#F5F0E8]",
  secondary: "bg-[#2D4A35]",
  white: "bg-white",
  dark: "bg-[#1C1C1C]",
  custom: "",
};

const Section: React.FC<SectionProps> = ({
  children,
  id,
  className = "",
  background = "default",
  customBackground,
  paddingSize = "lg",
  maxWidth = "xl",
  centered = false,
  withDivider = false,
  dividerColor,
  as: Tag = "section",
}) => {
  const bgClass =
    background === "custom" && customBackground
      ? ""
      : backgroundMap[background];

  const inlineStyle =
    background === "custom" && customBackground
      ? { backgroundColor: customBackground }
      : undefined;

  return (
    <Tag
      id={id}
      className={`relative w-full ${bgClass} ${className}`}
      style={inlineStyle}
    >
      {withDivider && (
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            backgroundColor: dividerColor ?? "#C9A96E",
            opacity: 0.4,
          }}
        />
      )}

      <div
        className={[
          "mx-auto w-full",
          maxWidthMap[maxWidth],
          paddingMap[paddingSize],
          centered ? "text-center" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>

      {withDivider && (
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            backgroundColor: dividerColor ?? "#C9A96E",
            opacity: 0.4,
          }}
        />
      )}
    </Tag>
  );
};

export default Section;