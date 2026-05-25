
import ReservationCard from "../components/ReservationCard";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";

export default function Dashboard() {
    const stats = [
      { label: "Upcoming Reservations", value: "2", trend: "Active" },
      { label: "Past Stays", value: "14", trend: "History" },
      { label: "Total Nights", value: "37", trend: "This year" },
    ]
    const [tab, setTab] = useState("upcoming")
    const reservations = [
      { id: "r1", roomName: "Ocean View Suite", dateRange: "Jun 10 - Jun 14", status: "confirmed" as const, total: 756, category: "upcoming" },
      { id: "r2", roomName: "City Loft Room", dateRange: "May 01 - May 03", status: "pending" as const, total: 298, category: "upcoming" },
      { id: "r3", roomName: "Garden Room", dateRange: "Mar 12 - Mar 16", status: "pending" as const, total: 540, category: "past" },
      { id: "r4", roomName: "Family Comfort Room", dateRange: "Feb 02 - Feb 05", status: "cancelled" as const, total: 0, category: "cancelled" },
    ]
    const filteredReservations = useMemo(
      () => reservations.filter((reservation) => reservation.category === tab),
      [tab]
    )
    const [form, setForm] = useState({
      fullName: "Alex Johnson",
      email: "alex@example.com",
      phone: "+1 555 012 345",
      emailNotifications: true,
    })
    const [saved, setSaved] = useState(false)
    const handleSave = () => {
      setSaved(true)
      window.setTimeout(() => setSaved(false), 1500)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 min-w-0">
          <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">My Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((item) => (
      <Card key={item.label} className="rounded-xl border-border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
      <CardTitle className="text-sm font-medium text-muted-foreground">{item.label}</CardTitle>
      <Badge variant="secondary">{item.trend}</Badge>
      </CardHeader>
      <CardContent>
      <p className="text-3xl font-semibold text-foreground">{item.value}</p>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">My Reservations</h2>
      <Tabs value={tab} onValueChange={setTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
      <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
      <TabsTrigger value="past">Past</TabsTrigger>
      <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
      </TabsList>

      <TabsContent value={tab} className="mt-4">
      {filteredReservations.length > 0 ? (
      <div className="grid gap-4">
      {filteredReservations.map((reservation) => (
      <ReservationCard
      key={reservation.id}
      roomName={reservation.roomName}
      dateRange={reservation.dateRange}
      status={reservation.status}
      total={reservation.total}
      />
      ))}
      </div>
      ) : (
      <Card>
      <CardContent className="p-6 text-sm text-muted-foreground">No reservations in this category yet.</CardContent>
      </Card>
      )}
      </TabsContent>
      </Tabs>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Account Settings</h2>
      <Card className="max-w-2xl rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle className="text-lg text-foreground">Profile details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="fullName">Full name</Label>
      <Input id="fullName" value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="phone">Phone</Label>
      <Input id="phone" value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} />
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <Label htmlFor="notifications">Email notifications</Label>
      <Switch id="notifications" checked={form.emailNotifications} onCheckedChange={(checked) => setForm((prev) => ({ ...prev, emailNotifications: checked }))} />
      </div>
      <Button onClick={handleSave}>{saved ? "Saved" : "Save changes"}</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}