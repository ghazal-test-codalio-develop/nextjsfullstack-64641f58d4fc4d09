import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
type ReservationStatus = "confirmed" | "pending" | "cancelled"

type ReservationCardProps = {
  roomName: string
  dateRange: string
  status: ReservationStatus
  total: number
}

export default function ReservationCard({ roomName, dateRange, status, total }: ReservationCardProps) {
  const [currentStatus, setCurrentStatus] = useState(status)

  const statusStyles: Record<string, string> = {
    confirmed: "bg-primary/10 text-primary hover:bg-primary/20",
    pending: "bg-accent/10 text-accent hover:bg-accent/20",
    cancelled: "bg-destructive/10 text-destructive hover:bg-destructive/20",
  }

  const handleCancel = () => {
    setCurrentStatus("cancelled")
  }

  return (
    <Card className="rounded-xl border-border shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-lg text-foreground">{roomName}</CardTitle>
          <p className="text-sm text-muted-foreground">{dateRange}</p>
        </div>
        <Badge className={statusStyles[currentStatus]}>{currentStatus}</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-foreground">Total: ${total}</p>
        {currentStatus === "confirmed" ? (
          <Button variant="destructive" size="sm" onClick={handleCancel}>
            Cancel
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled>
            {currentStatus === "cancelled" ? "Cancelled" : "Completed"}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}