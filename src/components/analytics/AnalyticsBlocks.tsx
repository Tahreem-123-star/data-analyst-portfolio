import { Column, Grid, Row, Text } from "@once-ui-system/core";

export type MetricItem = {
  label: string;
  value: string;
  note?: string;
};

export function MetricGrid({ items }: { items: MetricItem[] }) {
  return (
    <Grid
      fillWidth
      columns={Math.min(items.length, 4) as 1 | 2 | 3 | 4}
      s={{ columns: 2 }}
      gap="12"
      marginTop="12"
      marginBottom="20"
    >
      {items.map((item) => (
        <Column
          key={item.label}
          padding="16"
          gap="4"
          radius="l"
          background="surface"
          border="neutral-alpha-weak"
        >
          <Text textVariant="label-default-xs" onBackground="neutral-weak">
            {item.label}
          </Text>
          <Text
            textVariant="display-strong-xs"
            onBackground="neutral-strong"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {item.value}
          </Text>
          {item.note && (
            <Text textVariant="body-default-xs" onBackground="neutral-weak">
              {item.note}
            </Text>
          )}
        </Column>
      ))}
    </Grid>
  );
}

export type BarChartItem = {
  label: string;
  value: number;
  display: string;
  note?: string;
  highlight?: boolean;
};

export function BarChartCard({
  title,
  subtitle,
  items,
  max,
  caption,
}: {
  title: string;
  subtitle?: string;
  items: BarChartItem[];
  max?: number;
  caption?: string;
}) {
  const peak = max ?? Math.max(...items.map((item) => item.value), 1);

  return (
    <Column
      fillWidth
      padding="20"
      gap="16"
      radius="l"
      background="surface"
      border="neutral-alpha-weak"
      marginTop="12"
      marginBottom="20"
    >
      <Column gap="4">
        <Text textVariant="heading-strong-s" onBackground="neutral-strong">
          {title}
        </Text>
        {subtitle && (
          <Text textVariant="body-default-xs" onBackground="neutral-weak">
            {subtitle}
          </Text>
        )}
      </Column>
      <Column fillWidth gap="12" role="list" aria-label={title}>
        {items.map((item) => {
          const pct = Math.max(2, Math.min(100, (item.value / peak) * 100));
          return (
            <Column key={item.label} fillWidth gap="4" role="listitem">
              <Row fillWidth horizontal="between" vertical="center" gap="12">
                <Row gap="8" vertical="center" style={{ minWidth: 0 }}>
                  <Text
                    textVariant="label-default-s"
                    onBackground={item.highlight ? "brand-strong" : "neutral-strong"}
                  >
                    {item.label}
                  </Text>
                  {item.note && (
                    <Text textVariant="body-default-xs" onBackground="neutral-weak">
                      {item.note}
                    </Text>
                  )}
                </Row>
                <Text
                  textVariant="code-default-s"
                  onBackground={item.highlight ? "brand-strong" : "neutral-medium"}
                  style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}
                >
                  {item.display}
                </Text>
              </Row>
              <Row
                fillWidth
                height={10}
                radius="full"
                background="neutral-alpha-weak"
                overflow="hidden"
                aria-hidden
              >
                <Row
                  fillHeight
                  radius="full"
                  solid={item.highlight ? "brand-strong" : "neutral-strong"}
                  style={{
                    width: `${pct}%`,
                    opacity: item.highlight ? 1 : 0.72,
                    transition: "width 450ms ease",
                  }}
                />
              </Row>
            </Column>
          );
        })}
      </Column>
      {caption && (
        <Text textVariant="body-default-xs" onBackground="neutral-weak">
          {caption}
        </Text>
      )}
    </Column>
  );
}

export type ShareSegment = {
  label: string;
  value: number;
  display: string;
  tone?: "brand" | "accent" | "neutral" | "muted";
};

export function StackedShareBar({
  title,
  subtitle,
  segments,
  caption,
}: {
  title: string;
  subtitle?: string;
  segments: ShareSegment[];
  caption?: string;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  const segmentStyle = (tone: ShareSegment["tone"]) => {
    if (tone === "brand") return { solid: "brand-strong" as const, opacity: 1 };
    if (tone === "accent") return { solid: "accent-medium" as const, opacity: 0.9 };
    if (tone === "muted") return { solid: "neutral-weak" as const, opacity: 0.65 };
    return { solid: "neutral-strong" as const, opacity: 0.75 };
  };

  return (
    <Column
      fillWidth
      padding="20"
      gap="16"
      radius="l"
      background="surface"
      border="neutral-alpha-weak"
      marginTop="12"
      marginBottom="20"
    >
      <Column gap="4">
        <Text textVariant="heading-strong-s" onBackground="neutral-strong">
          {title}
        </Text>
        {subtitle && (
          <Text textVariant="body-default-xs" onBackground="neutral-weak">
            {subtitle}
          </Text>
        )}
      </Column>
      <Row
        fillWidth
        height={18}
        radius="full"
        overflow="hidden"
        gap="2"
        role="img"
        aria-label={`${title}: ${segments.map((s) => `${s.label} ${s.display}`).join(", ")}`}
      >
        {segments.map((segment) => {
          const widthPct = Math.max(0.6, (segment.value / total) * 100);
          const { solid, opacity } = segmentStyle(segment.tone);
          return (
            <Row
              key={segment.label}
              fillHeight
              solid={solid}
              style={{ width: `${widthPct}%`, opacity }}
              title={`${segment.label}: ${segment.display}`}
            />
          );
        })}
      </Row>
      <Row fillWidth gap="16" wrap>
        {segments.map((segment) => {
          const { solid, opacity } = segmentStyle(segment.tone);
          return (
            <Row key={segment.label} gap="8" vertical="center">
              <Row
                width={10}
                height={10}
                radius="full"
                solid={solid}
                style={{ opacity }}
                aria-hidden
              />
              <Text textVariant="label-default-s" onBackground="neutral-strong">
                {segment.label}
              </Text>
              <Text
                textVariant="code-default-s"
                onBackground="neutral-weak"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {segment.display}
              </Text>
            </Row>
          );
        })}
      </Row>
      {caption && (
        <Text textVariant="body-default-xs" onBackground="neutral-weak">
          {caption}
        </Text>
      )}
    </Column>
  );
}
