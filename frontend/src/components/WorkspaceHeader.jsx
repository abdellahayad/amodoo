import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { startsLabel } from "@/lib/dates";

export default function WorkspaceHeader({ trip }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/trips">← All trips</Link>
        </Button>
        <Badge
          variant="outline"
          className="font-mono text-2xs tracking-widest uppercase"
        >
          {startsLabel(trip)}
        </Badge>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          Group chat
        </Button>
        <Button variant="outline" size="sm">
          Share
        </Button>
      </div>
    </div>
  );
}
