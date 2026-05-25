

import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";

export default function Checkout() {
    const [payment, setPayment] = useState({ cardName: "", cardNumber: "", expiry: "", cvc: "" })
    const [isPaid, setIsPaid] = useState(false)
    const handleChange = (field: "cardName" | "cardNumber" | "expiry" | "cvc", value: string) => {
      setPayment((prev) => ({ ...prev, [field]: value }))
    }
    const handlePayment = () => {
      setIsPaid(true)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 min-w-0">
          <section className="space-y-4">
      <Card className="rounded-xl border-border shadow-sm">
      <CardContent className="space-y-4 p-5">
      <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">Reservation</Badge>
      <Badge variant="secondary">Payment</Badge>
      <Badge>Confirmation</Badge>
      </div>
      <Progress value={66} className="w-full" />
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">Complete your booking</h1>
      <div className="grid gap-6 lg:grid-cols-2">
      <Card className="rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle>Booking summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Room</span>
      <span className="text-foreground">Ocean View Suite</span>
      </div>
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Date range</span>
      <span className="text-foreground">Jun 10 - Jun 14</span>
      </div>
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Nights</span>
      <span className="text-foreground">4</span>
      </div>
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Price per night</span>
      <span className="text-foreground">$189</span>
      </div>
      <Separator />
      <div className="flex items-center justify-between">
      <span className="font-medium text-foreground">Total</span>
      <Badge className="text-base">$756</Badge>
      </div>
      </CardContent>
      </Card>

      <Card className="rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle>Payment details</CardTitle>
      <CardDescription>Payments are processed securely by Stripe.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="cardName">Name on card</Label>
      <Input id="cardName" value={payment.cardName} onChange={(event) => handleChange("cardName", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="cardNumber">Card number</Label>
      <Input id="cardNumber" value={payment.cardNumber} onChange={(event) => handleChange("cardNumber", event.target.value)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
      <Label htmlFor="expiry">Expiry</Label>
      <Input id="expiry" placeholder="MM/YY" value={payment.expiry} onChange={(event) => handleChange("expiry", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="cvc">CVC</Label>
      <Input id="cvc" value={payment.cvc} onChange={(event) => handleChange("cvc", event.target.value)} />
      </div>
      </div>
      <Button className="w-full" onClick={handlePayment}>{isPaid ? "Payment confirmed" : "Confirm and Pay"}</Button>
      {isPaid ? (
      <Alert>
      <AlertTitle>Booking confirmed</AlertTitle>
      <AlertDescription>Your reservation has been confirmed and sent to your email.</AlertDescription>
      </Alert>
      ) : null}
      </CardContent>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}