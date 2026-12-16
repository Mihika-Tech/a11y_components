import { Suspense } from "react";
import TaskDetails from "./task-details";

// Tasks are created in the browser (localStorage), so their ids can't be known at build time.
// A static export can't pre-render /tasks/<id> for them, so the id goes in the query string
// (/task-hub/tasks/view?id=t_123) and one static page reads it on the client.
export default function TaskDetailsPage() {
  return (
    // useSearchParams() needs a Suspense boundary in a static export.
    <Suspense fallback={<p className="text-sm text-mutedFg">Loading task…</p>}>
      <TaskDetails />
    </Suspense>
  );
}
