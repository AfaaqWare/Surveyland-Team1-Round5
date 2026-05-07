"use client";

import { useTranslations } from "next-intl";

export default function FAQHeader() {
  const t = useTranslations("faqPage.header");

  return (
    <div
      style={{
        textAlign: "center",
        paddingTop: "var(--space-5xl)",
        paddingBottom: "var(--space-3xl)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-md)",
      }}
    >
      {/* Title */}
      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--text-5xl)",
          fontWeight: "var(--font-regular)",
          color: "var(--color-text-primary)",
          margin: 0,
          lineHeight: "var(--leading-tight)",
        }}
      >
        {t("titlePrefix")}{" "}
        <span style={{ color: "var(--color-primary)" }}>
          {t("titleHighlight")}
        </span>
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "var(--text-base)",
          fontWeight: "var(--font-regular)",
          color: "var(--color-text-secondary)",
          margin: 0,
          lineHeight: "var(--leading-relaxed)",
          maxWidth: "1000px",
        }}
      >
        {t("subtitle")}
      </p>
    </div>
  );
}
