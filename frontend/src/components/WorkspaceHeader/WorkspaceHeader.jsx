import { Link } from "react-router-dom";
import Badge from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/button";
import { startsLabel } from "@/lib/dates";
import "./WorkspaceHeader.css";

export default function WorkspaceHeader({ trip }) {
  return (
    <div className="workspace-header">
      <div className="workspace-header__left">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/trips">← All trips</Link>
        </Button>
        <Badge variant="outline" className="workspace-header__badge">
          {startsLabel(trip)}
        </Badge>
      </div>

      <div className="workspace-header__right">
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
