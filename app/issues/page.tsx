import { Badge, Box, Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { ArrowDownIcon, ArrowUpIcon, PlusIcon } from "@radix-ui/react-icons";
import { Metadata } from "next";
import { headers } from "next/headers";
import NextLink from "next/link";
import IssueStatusBadge from "@/app/components/issueStatusBadge";
import IssuesStatuesFilter from "@/app/components/IssuesStatuesFilter";
import Link from "@/app/components/links";
import { Pagination } from "@/app/components/Pagination";
import { Issue } from "@/app/generated/prisma/client";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

const columns = [
  { label: "Title", value: "title", flex: 2 },
  { label: "Status", value: "status", flex: 1 },
  { label: "Created", value: "createdAt", flex: 1 },
] as const;

interface IssueQuery {
  status?: string;
  sort?: string;
  order?: string;
  page?: string;
}

interface IssuesResponse {
  issues: Issue[];
  issueCount: number;
}

async function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  }
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return host ? `${proto}://${host}` : "http://localhost:3000";
}

async function fetchIssues(query: IssueQuery): Promise<IssuesResponse> {
  const params = new URLSearchParams();
  if (query.status && query.status !== "all") params.set("status", query.status);
  if (query.sort) params.set("sort", query.sort);
  if (query.order) params.set("order", query.order);
  if (query.page) params.set("page", query.page);

  try {
    const baseUrl = await getBaseUrl();
    const res = await fetch(`${baseUrl}/api/issues?${params}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Failed to fetch issues: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error);
    return { issues: [], issueCount: 0 };
  }
}

function buildSortHref(query: IssueQuery, column: string) {
  const nextOrder = query.sort === column && query.order === "asc" ? "desc" : "asc";
  const params = new URLSearchParams({ sort: column, order: nextOrder });
  if (query.status && query.status !== "all") params.set("status", query.status);
  if (query.page) params.set("page", query.page);
  return `?${params}`;
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const IssuesPage = async ({
  searchParams,
}: {
  searchParams: Promise<IssueQuery>;
}) => {
  const query = await searchParams;
  const { issues, issueCount } = await fetchIssues(query);
  const currentPage = Number(query.page) || 1;

  return (
    <Box maxWidth="860px" mx="auto">
      <Flex align="center" justify="between" mb="5">
        <Flex align="center" gap="3">
          <Heading size="5">Issues</Heading>
          <Badge color="gray" variant="soft" radius="full">
            {issueCount}
          </Badge>
        </Flex>

        <Flex align="center" gap="3">
          <IssuesStatuesFilter />
          <Button asChild>
            <NextLink href="/issues/new">
              <PlusIcon />
              New Issue
            </NextLink>
          </Button>
        </Flex>
      </Flex>

      <Flex gap="4" mb="2" px="3" className="hidden md:flex">
        {columns.map((col) => {
          const SortIcon =
            query.sort !== col.value
              ? null
              : query.order === "desc"
                ? ArrowDownIcon
                : ArrowUpIcon;

          return (
            <Text
              key={col.value}
              size="1"
              color="gray"
              weight="medium"
              style={{ flex: col.flex }}
            >
              <Link href={buildSortHref(query, col.value)}>
                {col.label}
                {SortIcon && <SortIcon className="inline ml-1" />}
              </Link>
            </Text>
          );
        })}
      </Flex>

      {issues.length > 0 ? (
        <Flex direction="column" gap="2">
          {issues.map((issue) => (
            <Card key={issue.id} asChild>
              <NextLink href={`/issues/${issue.id}`} className="no-underline">
                <Flex align="center" gap="4">
                  <Box style={{ flex: 2, minWidth: 0 }}>
                    <Text
                      size="2"
                      weight="medium"
                      className="block truncate text-(--gray-12)"
                    >
                      {issue.title}
                    </Text>
                  </Box>

                  <Box style={{ flex: 1 }} className="hidden md:block">
                    <IssueStatusBadge status={issue.status} />
                  </Box>

                  <Box style={{ flex: 1 }} className="hidden md:block">
                    <Text size="2" color="gray" className="whitespace-nowrap">
                      {formatDate(issue.createdAt)}
                    </Text>
                  </Box>
                </Flex>
              </NextLink>
            </Card>
          ))}
        </Flex>
      ) : (
        <Card>
          <Text color="gray" size="2">
            No issues found.
          </Text>
        </Card>
      )}

      <Pagination
        currentPage={currentPage}
        itemCount={issueCount}
        pageSize={PAGE_SIZE}
      />
    </Box>
  );
};

export default IssuesPage;

export const metadata: Metadata = {
  title: "Issue Tracker - Issues",
  description: "View all issues and their status",
};
