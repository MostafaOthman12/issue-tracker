import { Card, Flex, Text } from "@radix-ui/themes";
import NextLink from "next/link";
import { getBaseUrl } from "@/app/lib/base-url";
import { IssueSummaryCounts } from "@/app/lib/types";

const statConfig = [
  { label: "Open Issues", status: "OPEN", color: "var(--red-9)" },
  { label: "In Progress", status: "IN_PROGRESS", color: "var(--orange-9)" },
  { label: "Closed Issues", status: "CLOSED", color: "var(--green-9)" },
] as const;

type Props = Partial<IssueSummaryCounts>;

export async function fetchIssueSummary(): Promise<IssueSummaryCounts> {
  try {
    const baseUrl = await getBaseUrl();
    const res = await fetch(`${baseUrl}/api/issues/summary`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Failed to fetch summary: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error);
    return { open: 0, inProgress: 0, closed: 0 };
  }
}

const IssueSummary = async (props: Props) => {
  const { open, inProgress, closed } =
    props.open !== undefined &&
    props.inProgress !== undefined &&
    props.closed !== undefined
      ? (props as IssueSummaryCounts)
      : await fetchIssueSummary();

  const counts = [open, inProgress, closed];

  return (
    <Flex gap="4">
      {statConfig.map(({ label, status, color }, i) => (
        <Card
          key={status}
          style={{ flex: 1, borderLeft: `3px solid ${color}` }}
        >
          <NextLink
            href={`/issues?status=${status}`}
            style={{ textDecoration: "none" }}
          >
            <Flex direction="column" gap="1">
              <Text size="2" color="gray">
                {label}
              </Text>
              <Text size="8" weight="bold" style={{ color }}>
                {counts[i]}
              </Text>
            </Flex>
          </NextLink>
        </Card>
      ))}
    </Flex>
  );
};

export default IssueSummary;
