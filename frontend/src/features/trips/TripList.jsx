import { useEffect, useState } from "react";

import Swal from "sweetalert2";
import { MapPinCheck } from "lucide-react";

import TripCard from "@/components/TripCard/TripCard";
import Input from "@/components/ui/Input/Input";
import Label from "@/components/ui/Label/Label";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/Field/Field";

import {
  createTrip,
  deleteTrip,
  getJoinedTrips,
  getTrips,
  getTripStats,
  updateTrip,
} from "@/api/Trips";


import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";



import TripsHeader from "@/components/TripsHeader/TripsHeader";
import TripFilters from "@/components/TripFilters/TripFilters";

export default function TripList() {
  const [formValues, setFormValues] = useState({});
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState(null);
  const [join, setJoin] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [tab, setTab] = useState("hosting");
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [cover, setCoverFile] = useState(null);

  useEffect(() => {
    Promise.all([getTrips(), getTripStats(), getJoinedTrips()])
      .then(([tripsResponse, statsResponse, membersResponse]) => {
        setTrips(tripsResponse.data);
        setStats(statsResponse);
        setJoin(membersResponse);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const refreshTrips = () => {
    return Promise.all([getTrips(), getTripStats()])
      .then(([tripsResponse, statsResponse]) => {
        setTrips(tripsResponse.data);
        setStats(statsResponse);
      })
      .catch((err) => setError(err.message));
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("cover", cover);
    fd.append("title", formValues.title);
    fd.append("destination", formValues.destination);
    fd.append("crew", formValues.crew ?? 2);
    fd.append("visibility", formValues.visibility);
    fd.append("day_number", formValues.day_number);
    fd.append("start_date", formValues.start_date);
    fd.append("end_date", formValues.end_date);

    Swal.fire({
      position: "center",
      icon: "success",
      title: "Your Trip has been created",
      showConfirmButton: false,
      timer: 1500,
    })
      .then(() => createTrip(fd))

      .then(() => refreshTrips())
      .then(() => setOpen(false))
      .catch((err) => {
        setError(err.message);
      });
  };

  const handleStatChange = (tripId, stat) => {
    updateTrip(tripId, { stat })
      .then(() => refreshTrips())
      .catch((err) => setError(err.message));
  };

  const handleDelete = (tripId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    })
      .then((result) => {
        if (result.isConfirmed) {
          return deleteTrip(tripId);
        }
      })
      .then(() => refreshTrips())
      .catch((err) => setError(err.message));
  };

  if (loading) return <p>Loading trips…</p>;
  if (error) return <p className="text-destructive">Error: {error}</p>;

  const scoped = tab === "joined" ? join : trips;

  const visible =
    filter === "all" ? scoped : scoped.filter((trip) => trip.stat === filter);
  return (
    <main className="px-4 py-6 lg:px-8">
      <TripsHeader tab={tab} handleTabChange={setTab} stats={stats} />

      <TripFilters filter={filter} onFilterChange={setFilter} trips={scoped}>
        {tab !== "joined" && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Start a trip</Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>start a trip</DialogTitle>
                <DialogDescription>
                  publish the shape of it - dates and stops can shift once your
                  crew joins.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmitForm}>
                <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field className="sm:col-span-2">
                    <Label htmlFor="cover">COVER IMAGE</Label>
                    <Input
                      id="cover"
                      name="cover"
                      type={"file"}
                      onChange={(e) => setCoverFile(e.target.files[0])}
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="where-to">WHERE TO</Label>
                    <Input
                      id="where-to"
                      name="destination"
                      onChange={handleChange}
                    />
                  </Field>
                  <Field>
                    <Label htmlFor="trip-name">TRIP NAME</Label>
                    <Input
                      id="trip-name"
                      name="title"
                      onChange={handleChange}
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="crew">CREW NUMBER</Label>
                    <Input
                      id="crew"
                      name="crew"
                      onChange={handleChange}
                      type={"number"}
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="day_number">DAY NUMBER</Label>
                    <Input
                      id="day_number"
                      name="day_number"
                      onChange={handleChange}
                      type={"number"}
                    />
                  </Field>

                  <Field className="sm:col-span-2">
                    <Label htmlFor="visibility">VISIBILITY</Label>
                    <Input
                      id="visibility"
                      name="visibility"
                      onChange={handleChange}
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input
                      id="start_date"
                      name="start_date"
                      type="date"
                      onChange={handleChange}
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="end_date">End Date</Label>
                    <Input
                      id="end_date"
                      name="end_date"
                      type="date"
                      onChange={handleChange}
                    />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline" type="button">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Publish trip</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </TripFilters>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {visible.length === 0 ? (
          <div className="col-span-full flex min-h-72 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-center">
            <MapPinCheck />
            <h2>No trips here yet</h2>
            <p>Start one and it shows up here the moment you publish</p>
            {tab !== "joined" && (
              <Button onClick={() => setOpen(true)}>Start a trip</Button>
            )}
          </div>
        ) : (
          visible.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onStatChange={handleStatChange}
              onDelete={handleDelete}
              canManage={tab !== "joined"}
            />
          ))
        )}
      </div>
      
    </main>
  );
}
