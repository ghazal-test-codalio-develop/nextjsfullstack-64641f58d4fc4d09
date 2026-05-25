

import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import { Link, useParams } from "react-router-dom";

export default function RoomDetail() {
    const roomTitle = "Ocean View Suite"
    const galleryImages = [
      "https://pixabay.com/get/g684021088293703465c7252a9da34114f4d1c540c4da70f3cd4fba8e8517325c0057cde37a0106cb1a88a3d7f46568e58c529d6a32e45b108bfd822380d714f4_640.jpg",
      "https://pixabay.com/get/g6e1e47b2fdc9c9833a861614719b28999248aaa1769d768e2132f0c7d5a8b4958aa81edf6bea57c6daab2d89ce723a7ab41b724ce7c2f5f0988c23b9b78a9cd5_640.jpg",
      "https://pixabay.com/get/g7e4b5504596a7504c0a9dd94808f4f4d74db825600496e443f6694c2dfeab70148068a0d5172b41c2caef408e9340267_640.jpg",
    ]
    const { id } = useParams()
    const [step, setStep] = useState(1)
    const [dates, setDates] = useState({ checkIn: "", checkOut: "" })
    const amenities = ["King bed", "Wi-Fi", "Breakfast", "Workspace", "Sea view"]
    const handleNextStep = () => {
      setStep((prev) => (prev < 3 ? prev + 1 : prev))
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 min-w-0">
          <section className="space-y-3">
      <Button asChild variant="link" className="h-auto p-0 text-muted-foreground">
      <Link to="/rooms">← Back to rooms</Link>
      </Button>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">{roomTitle}</h1>
      <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">Free cancellation</Badge>
      <Badge variant="secondary">Instant confirmation</Badge>
      </div>
      </div>
      <Button asChild>
      <Link to="/check-out">Continue to Checkout</Link>
      </Button>
      </div>
      <Separator />
      </section>
  <section className="space-y-4">
      <Card className="rounded-xl border-border shadow-sm">
      <CardContent className="grid gap-4 p-4 md:grid-cols-3">
      {galleryImages.map((image, index) => (
      <img key={image} src={image} alt={`Room view ${index + 1}`} className="h-56 w-full rounded-lg object-cover" />
      ))}
      </CardContent>
      </Card>
      </section>
  <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card className="rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle className="text-xl text-foreground">Room information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <p className="text-muted-foreground">Spacious suite with ocean-facing windows, premium bedding, and a dedicated workspace for remote-friendly stays.</p>
      <div className="flex flex-wrap gap-2">
      {amenities.map((item) => (
      <Badge key={item} variant="secondary">{item}</Badge>
      ))}
      </div>
      <Separator />
      <p className="text-2xl font-bold text-primary">$189 / night</p>
      <p className="text-sm text-muted-foreground">Room reference: {id ?? "1"}</p>
      </CardContent>
      </Card>

      <Card className="sticky top-24 h-fit rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle className="text-lg text-foreground">Booking flow</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <Progress value={(step / 3) * 100} />
      <Input type="date" value={dates.checkIn} onChange={(event) => setDates((prev) => ({ ...prev, checkIn: event.target.value }))} />
      <Input type="date" value={dates.checkOut} onChange={(event) => setDates((prev) => ({ ...prev, checkOut: event.target.value }))} />
      <Button asChild className="w-full" onClick={handleNextStep}>
      <Link to="/check-out">Next: Guest Details</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}