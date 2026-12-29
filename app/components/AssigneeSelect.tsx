"use client";
import { Select } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { User } from "next-auth";
import { useQuery } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";

interface Props {
  issueId: number;
  assignedToUserId: string | null;
}

const AssigneeSelect = ({ issueId, assignedToUserId }: Props) => {
  const router = useRouter();
  const {
    data: users,
    isLoading,
    error,
  } = useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("/api/users");
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
      return res.json();
    },
    staleTime: 60 * 1000,
    retry: 2,
  });

  const [assigneeId, setAssigneeId] = useState(
    assignedToUserId || "unassigned",
  );

  useEffect(() => {
    setAssigneeId(assignedToUserId || "unassigned");
  }, [assignedToUserId]);

  const handleSubmit = async (value: string) => {
    const previousAssigneeId = assigneeId;
    setAssigneeId(value);

    try {
      const res = await fetch(`/api/issues/${issueId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          assignedToUserId: value === "unassigned" ? null : value,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update issue");
      }

      toast.success("Assignee updated!");
      router.refresh();
    } catch {
      setAssigneeId(previousAssigneeId);
      toast.error("Changes could not be saved.");
    }
  };

  if (error) return null;

  return (
    <>
      <Select.Root
        value={assigneeId}
        onValueChange={handleSubmit}
        disabled={isLoading}
      >
        <Select.Trigger placeholder={isLoading ? "Loading..." : "Assign..."} />
        <Select.Content>
          <Select.Group>
            <Select.Label>Suggestions</Select.Label>
            <Select.Item value="unassigned">Unassigned</Select.Item>
            {users?.map((user) =>
              user.id ? (
                <Select.Item key={user.id} value={user.id}>
                  {user.name ?? user.email}
                </Select.Item>
              ) : null,
            )}
          </Select.Group>
        </Select.Content>
      </Select.Root>
      <Toaster />
    </>
  );
};

export default AssigneeSelect;
