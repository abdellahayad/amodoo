import { NavLink } from "react-router-dom";
import Badge from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/button";
import { EarthLock, Earth } from "lucide-react";
import { formatDate, startsLabel } from "@/lib/dates";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import "./TripCard.css";

export default function TripCard({
  trip,
  onStatChange,
  onDelete,
  canManage = true,
}) {
  return (
    <article className="trip-card">
      <div className="trip-card__media">
        {trip.cover_url ? (
          <img
            src={trip.cover_url}
            alt={trip.title}
            className="trip-card__cover"
          />
        ) : (
          <div className="trip-card__cover trip-card__cover--empty" />
        )}

        <div className="trip-card__badges">
          <Badge variant="outline" className="trip-card__pill">
            {startsLabel(trip)}
          </Badge>
          <span className="trip-card__visibility">
            {trip.visibility === "public" ? (
              <Earth className="trip-card__icon" />
            ) : (
              <EarthLock className="trip-card__icon" />
            )}
          </span>
        </div>

        <div className="trip-card__overlay">
          <div className="trip-card__overlay-text">
            <span className="trip-card__destination">{trip.destination}</span>
            <h3 className="trip-card__title">{trip.title}</h3>
          </div>
        </div>
      </div>

      <div className="trip-card__body">
        <div className="trip-card__dates">
          <span>
            {formatDate(trip.start_date)} – {formatDate(trip.end_date)}
          </span>
        </div>

        <div className="trip-card__hosting">
          <div className="trip-card__hosting-info">
            <div className="trip-card__hosting-text">
              <p>{trip.crew} travellers</p>
              <p className="trip-card__hosting-label">You are hosting</p>
            </div>
          </div>
        </div>

        <div className="trip-card__actions">
          <Button asChild className="trip-card__primary">
            <NavLink to={`/trips/${trip.id}/workspace`}>Open workspace</NavLink>
          </Button>
          <Button variant="outline">Group chat</Button>
          {canManage && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="More options">
                  ⋮
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="trip-card__menu">
                <DropdownMenuItem
                  onSelect={() => onStatChange(trip.id, "planning")}
                >
                  Mark as planning
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => onStatChange(trip.id, "confirmed")}
                >
                  Mark as confirmed
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => onStatChange(trip.id, "past")}
                >
                  Mark as finished
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => console.log("share")}>
                  Copy link
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => onDelete(trip.id)}
                >
                  Delete trip
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </article>
  );
}
