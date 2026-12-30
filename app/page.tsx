import { Box, Card, Grid, Heading, Text } from "@radix-ui/themes";
import { Metadata } from "next";
import LatestIssues from "./components/LatestIssues";
import IssueSummary, { fetchIssueSummary } from "./components/IssusSummary";
import IssueChart from "./components/IssueChart";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { open, inProgress, closed } = await fetchIssueSummary();

  return (
    <Box maxWidth="960px" mx="auto">
      <Box mb="6">
        <Heading size="6" mb="1">
          Dashboard
        </Heading>
        <Text color="gray" size="2">
          A quick overview of your project&apos;s issue activity.
        </Text>
      </Box>

      <Box mb="5">
        <IssueSummary open={open} inProgress={inProgress} closed={closed} />
      </Box>

      <Grid columns={{ initial: "1", md: "2" }} gap="5">
        <Card>
          <Heading size="3" mb="4">
            Issues by Status
          </Heading>
          <IssueChart open={open} inProgress={inProgress} closed={closed} />
        </Card>

        <LatestIssues />
      </Grid>
    </Box>
  );
}

export const metadata: Metadata = {
  title: "Issue Tracker - Dashboard",
  description: "View a summary of all issues and their status",
};
