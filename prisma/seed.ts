import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient, Status } from "../app/generated/prisma/client";

const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

const seedUsers = [
  {
    name: "Alex Rivera",
    username: "arivera",
    email: "alex.rivera@example.com",
    emailVerified: new Date("2026-11-15T10:00:00Z"),
  },
  {
    name: "Sarah Chen",
    username: "schen",
    email: "sarah.chen@example.com",
    emailVerified: new Date("2026-11-18T14:30:00Z"),
  },
  {
    name: "Marcus Johnson",
    username: "mjohnson",
    email: "marcus.johnson@example.com",
    emailVerified: new Date("2026-11-20T09:15:00Z"),
  },
  {
    name: "Elena Rostova",
    username: "erostova",
    email: "elena.rostova@example.com",
    emailVerified: new Date("2026-11-25T16:45:00Z"),
  },
];

function daysAgo(days: number, hoursOffset = 0): Date {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(date.getHours() - hoursOffset);
  return date;
}

async function main() {
  console.log("Seeding users...");
  const usersByUsername = new Map<string, string>();

  for (const userData of seedUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {
        name: userData.name,
        username: userData.username,
      },
      create: userData,
    });
    usersByUsername.set(userData.username, user.id);
  }

  const seedIssues: {
    title: string;
    description: string;
    status: Status;
    assigneeUsername?: string;
    createdAt: Date;
  }[] = [
    {
      title: "Authentication callback fails on expired OAuth state cookie",
      description:
        "Signing in after leaving the OAuth screen idle throws `CallbackRouteError`.\n\n- Reproduce on `/api/auth/signin`\n- Clear stale state cookies cleanly",
      status: Status.OPEN,
      assigneeUsername: "arivera",
      createdAt: daysAgo(0, 2),
    },
    {
      title: "Add keyboard shortcut to create a new issue from any page",
      description:
        "Pressing `c` outside text inputs should navigate directly to `/issues/new` for faster issue triage.",
      status: Status.IN_PROGRESS,
      assigneeUsername: "schen",
      createdAt: daysAgo(1, 3),
    },
    {
      title: "Mobile navbar menu remains open after clicking a route link",
      description:
        "On viewports under `768px`, tapping **Issues** or **Dashboard** navigates properly but does not collapse the drawer.",
      status: Status.OPEN,
      createdAt: daysAgo(2, 1),
    },
    {
      title: "Assignee dropdown flashes loading state on window refocus",
      description:
        "Tune `staleTime` and `refetchOnWindowFocus` in `AssigneeSelect.tsx` so cached user lists do not flicker.",
      status: Status.IN_PROGRESS,
      assigneeUsername: "erostova",
      createdAt: daysAgo(3, 5),
    },
    {
      title: "Fix pagination reset when changing status filter on page 2+",
      description:
        "Selecting **Closed** while on `?page=2` keeps the `page` query param, resulting in an empty list when fewer than 10 results match.",
      status: Status.CLOSED,
      assigneeUsername: "mjohnson",
      createdAt: daysAgo(4, 2),
    },
    {
      title: "Markdown code blocks overflow container on narrow screens",
      description:
        "Long lines inside fenced code blocks cause horizontal page scroll on `/issues/[id]`. Add `overflow-x: auto` to `pre`.",
      status: Status.OPEN,
      assigneeUsername: "schen",
      createdAt: daysAgo(5, 4),
    },
    {
      title: "Dashboard bar chart tooltip contrast is unreadable in dark mode",
      description:
        "Recharts default white tooltip clashes with light text under Radix dark theme. Match `--color-panel-solid` tokens.",
      status: Status.CLOSED,
      assigneeUsername: "erostova",
      createdAt: daysAgo(7, 1),
    },
    {
      title: "Validate issue status enum on GET /api/issues query parameter",
      description:
        "Passing an invalid `?status=FOO` causes a Prisma validation error instead of falling back or returning `400 Bad Request`.",
      status: Status.OPEN,
      createdAt: daysAgo(8, 6),
    },
    {
      title: "Add optimistic UI feedback when updating issue status",
      description:
        "Update the status badge immediately on selection and roll back with `react-hot-toast` if `PATCH /api/issues/:id` fails.",
      status: Status.IN_PROGRESS,
      assigneeUsername: "arivera",
      createdAt: daysAgo(10, 2),
    },
    {
      title: "Confirmation dialog before permanently deleting an issue",
      description:
        "Ensure `DeleteIssueButton` disables the confirm action while the `DELETE` request is in flight to prevent double submits.",
      status: Status.CLOSED,
      assigneeUsername: "arivera",
      createdAt: daysAgo(11, 5),
    },
    {
      title: "Support sorting issues by assignee name in list view",
      description:
        "Extend `GET /api/issues` sort whitelist to allow ordering by `assignedToUser.name` alongside `title` and `createdAt`.",
      status: Status.OPEN,
      createdAt: daysAgo(13, 3),
    },
    {
      title: "SimpleMDE editor triggers hydration warning on edit route",
      description:
        "Load `react-simplemde-editor` via `next/dynamic` with `ssr: false` and display a matching skeleton placeholder.",
      status: Status.CLOSED,
      assigneeUsername: "schen",
      createdAt: daysAgo(15, 1),
    },
    {
      title: "Rate-limit unauthenticated requests to public API endpoints",
      description:
        "Protect `/api/issues` and `/api/issues/latest` against bursts using IP-based sliding window middleware.",
      status: Status.OPEN,
      assigneeUsername: "mjohnson",
      createdAt: daysAgo(17, 4),
    },
    {
      title: "Empty state illustration and CTA when no issues match filter",
      description:
        "Replace plain `No issues found.` text with a helpful clear-filters link and **New Issue** button.",
      status: Status.OPEN,
      createdAt: daysAgo(19, 2),
    },
    {
      title: "Configure Sentry tunnel route exclusion in auth middleware",
      description:
        "Verify `/monitoring` rewrite in `next.config.ts` bypasses session checks so client error envelopes are never blocked.",
      status: Status.CLOSED,
      assigneeUsername: "mjohnson",
      createdAt: daysAgo(21, 6),
    },
    {
      title: "Allow expanding issue description column beyond 191 characters",
      description:
        "Add `@db.Text` to `Issue.description` in `schema.prisma` so detailed bug reports with stack traces are not truncated.",
      status: Status.IN_PROGRESS,
      assigneeUsername: "mjohnson",
      createdAt: daysAgo(23, 3),
    },
    {
      title: "Include OpenGraph metadata on individual issue detail pages",
      description:
        "Generate dynamic title and summary description in `generateMetadata` on `app/issues/[id]/page.tsx`.",
      status: Status.CLOSED,
      assigneeUsername: "erostova",
      createdAt: daysAgo(25, 2),
    },
    {
      title: "Highlight active navigation link for nested /issues/* routes",
      description:
        "Use `pathname.startsWith('/issues')` in `NavBar.tsx` so viewing or creating an issue keeps **Issues** highlighted.",
      status: Status.IN_PROGRESS,
      assigneeUsername: "schen",
      createdAt: daysAgo(26, 4),
    },
    {
      title: "Add full-text search bar to filter issues by title or keyword",
      description:
        "Add a debounced search input to `/issues` toolbar that filters results via Prisma `contains` query.",
      status: Status.OPEN,
      assigneeUsername: "erostova",
      createdAt: daysAgo(28, 1),
    },
    {
      title: "Display relative timestamps with full date tooltip on hover",
      description:
        "Show `2 hours ago` on recent issues and reveal the exact localized timestamp inside a Radix `<Tooltip>`.",
      status: Status.OPEN,
      createdAt: daysAgo(30, 5),
    },
  ];

  console.log("Seeding issues...");
  const existingIssues = await prisma.issue.findMany({
    select: { title: true },
  });
  const existingTitles = new Set(existingIssues.map((i) => i.title));

  const issuesToCreate = seedIssues
    .filter((issue) => !existingTitles.has(issue.title))
    .map((issue) => ({
      title: issue.title,
      description: issue.description,
      status: issue.status,
      assignedToUserId: issue.assigneeUsername
        ? (usersByUsername.get(issue.assigneeUsername) ?? null)
        : null,
      createdAt: issue.createdAt,
    }));

  if (issuesToCreate.length > 0) {
    await prisma.issue.createMany({ data: issuesToCreate });
  }

  console.log(
    `Seed complete: ${seedUsers.length} users upserted, ${issuesToCreate.length} new issues created (${existingTitles.size} already existed).`,
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
