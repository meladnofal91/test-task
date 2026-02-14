import type { FilterType } from "../types";
import { Button } from "@/components/ui/button";

interface Props {
  filter: FilterType;
  onChange: (filter: FilterType) => void;
}

export default function FilterBar({ filter, onChange }: Props) {
  return (
    <div className="flex gap-2 justify-center">
      <Button
        variant={filter === "all" ? "default" : "outline"}
        onClick={() => onChange("all")}
      >
        All
      </Button>

      <Button
        variant={filter === "active" ? "default" : "outline"}
        onClick={() => onChange("active")}
      >
        Active
      </Button>

      <Button
        variant={filter === "completed" ? "default" : "outline"}
        onClick={() => onChange("completed")}
      >
        Completed
      </Button>
    </div>
  );
}
