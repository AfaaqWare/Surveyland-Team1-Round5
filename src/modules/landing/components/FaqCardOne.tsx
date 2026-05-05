import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface FaqCardOneProps {
  titleKey: string;
  descriptionKey: string;
}

export default function FaqCardOne({ titleKey, descriptionKey }: FaqCardOneProps) {
  const t = useTranslations();

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        borderRadius: "var(--radius-2xl)",
        padding: "var(--space-5xl)",
        boxShadow: "var(--shadow-md)",
        transition: `box-shadow var(--motion-normal) var(--ease-out)`,
        cursor: "pointer",
        width: "100%",
        maxWidth: "50rem",
        marginInline: "auto",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
        {/* Title - without variant prop to avoid overriding */}
        <div>
          <h3
            style={{
              color: "var(--color-primary)",
              fontSize: "var(--text-lg)",
              fontWeight: "var(--font-semibold)",
              fontFamily: "var(--font-heading)",
              textAlign: "left",
              margin: 0,
            }}
          >
            {t(titleKey)}
          </h3>
        </div>

        {/* Description */}
        <Text
  
        >
          {t(descriptionKey)}
        </Text>
      </div>
    </div>
  );
}