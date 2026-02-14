import type { Task } from "../types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (task: Task) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-start gap-3">
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => onToggle(task.id)}
          />

          <div>
            <h4
              className={`font-medium ${
                task.completed ? "line-through text-muted-foreground" : ""
              }`}
            >
              {task.title}
            </h4>

            {task.description && (
              <p className="text-sm text-muted-foreground">
                {task.description}
              </p>
            )}

            <small className="text-xs text-muted-foreground">
              {new Date(task.createdAt).toLocaleString()}
            </small>
          </div>
        </div>

        <Button variant="destructive" size="sm" onClick={() => onDelete(task)}>
          Delete
        </Button>
      </CardContent>
    </Card>
  );
}
