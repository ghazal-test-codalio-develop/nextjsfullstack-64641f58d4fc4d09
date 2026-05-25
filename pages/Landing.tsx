

import { ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate()
    const [search, setSearch] = useState({
      checkIn: "",
      checkOut: "",
      guests: "2",
    })
    const handleFieldChange = (field: "checkIn" | "checkOut" | "guests", value: string) => {
      setSearch((prev) => ({ ...prev, [field]: value }))
    }
    const handleSubmit = () => {
      navigate("/rooms")
    }
    const highlights = [
      {
        title: "Secure checkout with Stripe",
        image: "https://pixabay.com/get/gb7f5a3d2239ba655680ada2bee755b5ec182400a171b9c27be2b8c58200910b34a374bd49067cacf0b81fd3dab2f7a515a7b80a26eaa9e1ecb2056453287e2fc_640.jpg",
      },
      {
        title: "Verified room details",
        image: "https://pixabay.com/get/gf4725080670b5b9bc062f3eba1697be865d6a9b7b6a9e5bb73411a783c9e04b1a05e5c0c4dbf900bf042b2c106aac0ebf0b77daaace831e4f9b4a8fac3fb3753_640.jpg",
      },
      {
        title: "Instant confirmation after payment",
        image: "https://pixabay.com/get/gf7c0ebdb05159ac73b3d26eeac544f1c3b6c9ca1c366e45e9d4556e386a63f87336a72bbe6644757da3feebb2cdbf4427994f29b5260a7dbc893dbabb06e2c4a_640.jpg",
      },
    ]
    const features = [
      {
        title: "Fast room discovery",
        description: "Filter availability by your dates and preferences.",
        icon: Sparkles,
      },
      {
        title: "Transparent pricing",
        description: "See nightly rates and total cost before payment.",
        icon: Wallet,
      },
      {
        title: "Manage reservations",
        description: "View upcoming and past stays in one dashboard.",
        icon: ShieldCheck,
      },
    ]
    const steps = ["Search available rooms", "Review room details", "Checkout and confirm booking"]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-0 py-0 min-w-0">
          <section className="grid gap-6 rounded-xl border border-border bg-card p-6 shadow-sm md:grid-cols-2 md:items-center">
      <div className="space-y-4">
      <h1 className="text-4xl font-bold tracking-tight text-foreground">Book trusted rooms in minutes</h1>
      <p className="text-muted-foreground">Search by dates, compare amenities, and reserve securely.</p>
      <Card className="border-border">
      <CardContent className="grid gap-4 p-5 md:grid-cols-3">
      <div className="space-y-2">
      <Label htmlFor="checkIn">Check in</Label>
      <Input id="checkIn" type="date" value={search.checkIn} onChange={(event) => handleFieldChange("checkIn", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="checkOut">Check out</Label>
      <Input id="checkOut" type="date" value={search.checkOut} onChange={(event) => handleFieldChange("checkOut", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="guests">Guests</Label>
      <Input id="guests" type="number" min={1} value={search.guests} onChange={(event) => handleFieldChange("guests", event.target.value)} />
      </div>
      <div className="md:col-span-3">
      <Button className="w-full" onClick={handleSubmit}>Search Rooms</Button>
      </div>
      </CardContent>
      </Card>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
      <img
      src="https://pixabay.com/get/gff02b7f579501b642d73be897ba450551e45aba5f97bf572d74fb765a3d1bbc731e0ba0014b457fb624adce12b0f1f8ab7b7e00ee20bfe339a7023a1facae1ea_640.jpg"
      alt="Hotel room interior"
      className="h-full w-full object-cover"
      />
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Trusted booking experience</h2>
      <div className="grid gap-4 md:grid-cols-3">
      {highlights.map((item) => (
      <Card key={item.title} className="overflow-hidden border-border shadow-sm">
      <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
      <CardContent className="space-y-3 p-4">
      <Badge variant="secondary">Trusted</Badge>
      <p className="text-sm text-foreground">{item.title}</p>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Why travelers choose us</h2>
      <div className="grid gap-6 md:grid-cols-3">
      {features.map((feature) => (
      <Card key={feature.title} className="rounded-xl border-border shadow-sm">
      <CardHeader>
      <feature.icon className="h-5 w-5 text-primary" />
      <CardTitle className="text-lg text-foreground">{feature.title}</CardTitle>
      <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
      </CardHeader>
      <CardContent>
      <p className="text-sm text-muted-foreground">Designed for fast booking on any device.</p>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">How booking works</h2>
      <Card className="rounded-xl border-border shadow-sm">
      <CardContent className="space-y-4 p-6">
      {steps.map((step, index) => (
      <div key={step}>
      <div className="flex items-center justify-between rounded-lg border border-border p-4">
      <p className="text-sm font-medium text-foreground">{index + 1}. {step}</p>
      </div>
      {index < steps.length - 1 ? <Separator className="mt-4" /> : null}
      </div>
      ))}
      <Button asChild className="w-full md:w-auto">
      <Link to="/rooms">Start Searching</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
  <section className="rounded-xl bg-primary p-8 text-primary-foreground shadow-md">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
      <h2 className="text-2xl font-semibold tracking-tight">Ready for your next trip?</h2>
      <p className="text-primary-foreground/90">Find available rooms and book with confidence today.</p>
      </div>
      <Button asChild variant="secondary">
      <Link to="/rooms">Browse Rooms</Link>
      </Button>
      </div>
      </section>
      </div>
    </div>
  );
}