import { useEffect, useState } from 'react';
import { getTrips, createTrip, getTripStats, updateTrip, deleteTrip, getJoinedTrips } from '@/api/Trips';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TripCard from '@/components/TripCard';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {MapPinCheck} from "lucide-react";
import Swal from 'sweetalert2'


export default function TripList() {
  const [formValues, setFormValues] = useState({});
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState(null);
  const [join, setJoin] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [tab, setTab] = useState('hosting');
  const [filter, setFilter] = useState('all');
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
    setFormValues({...formValues, 
      [e.target.name] : e.target.value
    });
  }

const refreshTrips = () => {
  return Promise.all([getTrips(), getTripStats()])
  .then(([tripsResponse, statsResponse]) => {
    setTrips(tripsResponse.data);
    setStats(statsResponse);
  })
  .catch((err) => setError(err.message));
}

const handleSubmitForm = (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append('cover', cover);
    fd.append('title', formValues.title);
    fd.append('destination', formValues.destination);
    fd.append('crew', formValues.crew ?? 2);
    fd.append('visibility', formValues.visibility);
    fd.append('day_number', formValues.day_number); 
    fd.append('start_date', formValues.start_date);
    fd.append('end_date', formValues.end_date);

    Swal.fire({
  position: "center",
  icon: "success",
  title: "Your Trip has been created",
  showConfirmButton: false,
  timer: 1500
}).then(() => createTrip(fd))

    .then(() => refreshTrips())
    .then(() => setOpen(false))
    .catch((err) => { setError(err.message)});
}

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
    confirmButtonText: "Yes, delete it!"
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

  const scoped = tab === 'joined' ? join : trips;
  
  const visible = filter === 'all' ? scoped : scoped.filter((trip) => trip.stat === filter);
  


  return (
    <main className="px-4 py-6 lg:px-8">



      <div className="mb-[38px] flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="pt-1">
          <div className="mb-3.5 flex items-center gap-[9px]">
            <span className="h-px w-[22px] bg-primary" />
            <span className="font-mono text-2xs tracking-widest text-primary">YOUR TRAVEL WORKSPACE</span>
          </div>
          <h1 className="mb-2.5 text-3xl leading-none">Trips</h1>
          <p className="text-md leading-normal font-light text-muted-foreground">
            Trips you started — manage who joins, plan together, keep everyone moving.
          </p>
        </div>

        <div className="flex flex-none flex-col gap-3">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              
              <TabsTrigger
                value="hosting"
                className="data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Trips I host <span className="font-mono text-sm font-normal opacity-60">{stats.hosted}</span>
              </TabsTrigger>
              <TabsTrigger
                value="joined"
                className="data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Trips I joined <span className="font-mono text-sm font-normal opacity-60">{stats.joined}</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>





      <div>
        <div className="mb-4 flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <h2 className="flex items-center gap-2.5 font-display">
            You're Trips
          </h2>
          <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto lg:flex-none lg:gap-3">
            <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">
                All <span className="font-mono text-sm font-normal opacity-60">{scoped.length}</span>
              </TabsTrigger>
              <TabsTrigger value="planning">
                Planning <span className="font-mono text-sm font-normal opacity-60">{scoped.filter((trip) => trip.stat === 'planning').length}</span>
              </TabsTrigger>
              <TabsTrigger value="confirmed">
                Confirmed <span className="font-mono text-sm font-normal opacity-60">{scoped.filter((trip) => trip.stat === 'confirmed').length}</span>
              </TabsTrigger>
              <TabsTrigger value="past">
                Past <span className="font-mono text-sm font-normal opacity-60">{scoped.filter((trip) => trip.stat === 'past').length}</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>



{ tab !== 'joined' && <Dialog open={open} onOpenChange={setOpen}>
      
        <DialogTrigger asChild>
          <Button>Start a trip</Button>

        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>start a trip</DialogTitle>
            <DialogDescription>
              publish the shape of it - dates and stops can shift once your crew joins.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitForm}>
          
          <FieldGroup>
            <Field>
              <Label htmlFor="cover">COVER IMAGE</Label>
              <Input id="cover" name="cover"
              type={"file"}
              onChange={(e) => setCoverFile(e.target.files[0])}/>
            </Field>

            <Field>
              <Label htmlFor="name-1">WHERE TO</Label>
              <Input id="where-to" name="destination" onChange={handleChange}/>
            </Field>
            <Field>
              <Label htmlFor="trip-name">TRIP NAME</Label>
              <Input id="trip-name" name="title" onChange={handleChange}/>
            </Field>

            <Field>
              <Label htmlFor="crew">CREW NUMBER</Label>
              <Input id="crew" name="crew" onChange={handleChange} type={"number"}/>
            </Field>

            <Field>
              <Label htmlFor="day_number">DAY NUMBER</Label>
              <Input id="day_number" name="day_number" onChange={handleChange} type={"number"}/>
            </Field>

            <Field>
              <label htmlFor='visibility'>VISIBILITY</label>
              <Input id='visibility' name='visibility' onChange={handleChange} />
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
              <Label htmlFor="start-date">End Date</Label>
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
              <Button variant="outline" type="button">Cancel</Button>
            </DialogClose>
            <Button type="submit">Publish trip</Button>
          </DialogFooter>
          </form>
        </DialogContent>

        </Dialog>
}
      </div>
      </div>
      


        <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {visible.length === 0 ? (
              <div className="col-span-full flex min-h-[300px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-center">
                <MapPinCheck />
                <h2>No trips here yet</h2>
                <p>Start one and it shows up here the moment you publish</p>
                {tab !== 'joined' && <Button onClick={() => setOpen(true)}>Start a trip</Button>}
              </div>
            ) 
            : (visible.map((trip) => (
            <TripCard key={trip.id} trip={trip} onStatChange={handleStatChange} onDelete={handleDelete} canManage={tab !== 'joined'}/>
          ))) }
        </div>
      </div>
    </main>
  );
}
