"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getTask, updateTaskStatus, type Task } from "@/lib/task-hub/storage";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/patterns/toast/toast-provider";

export default function TaskDetails() {
  const id = useSearchParams().get("id") ?? "";
  const toast = useToast();

  // undefined = still reading localStorage, null = no task with this id
  const [task, setTask] = React.useState<Task | null | undefined>(undefined);

  React.useEffect(() => {
    setTask(getTask(id));
  }, [id]);

  if (task === undefined) {
    return <p className="text-sm text-mutedFg">Loading task…</p>;
  }

  if (task === null) {
    return (
      <div className="max-w-xl rounded-lg border border-border bg-card p-5 shadow-soft">
        <h2 className="text-lg font-semibold">Task not found</h2>
        <p className="mt-1 text-sm text-mutedFg">It may have been deleted, or it was created in another browser.</p>
        <Link className="mt-4 inline-block text-sm underline" href="/task-hub/dashboard">
          Back to dashboard
        </Link>
      </div>
    );
  }

  const isDone = task.status === "done";

  function toggleStatus() {
    const updated = updateTaskStatus(task!.id, isDone ? "open" : "done");
    setTask(updated);
    toast.success(isDone ? "Reopened task" : "Marked as done", "Task status updated.");
  }

  return (
    <div className="max-w-2xl rounded-lg border border-border bg-card p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">{task.title}</h2>
          <p className="mt-1 text-sm text-mutedFg">
            Status: <span className="font-medium text-fg">{isDone ? "Done" : "Open"}</span>
            {" · "}
            Created {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>
        <Button variant="secondary" onClick={toggleStatus}>
          {isDone ? "Reopen" : "Mark as done"}
        </Button>
      </div>

      <p className="mt-4 whitespace-pre-wrap text-sm">{task.description}</p>

      <Link className="mt-6 inline-block text-sm underline" href="/task-hub/dashboard">
        Back to dashboard
      </Link>
    </div>
  );
}
