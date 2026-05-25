import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
type RoomCardProps = {
  id: string
  name: string
  image: string
  capacity: number
  sizeLabel: string
  pricePerNight: number
  amenities: string[]
}

export default function RoomCard({ id, name, image, capacity, sizeLabel, pricePerNight, amenities }: RoomCardProps) {
  return (
    <Card className="overflow-hidden rounded-xl border-border shadow-sm transition-colors duration-200">
      <img src={image} alt={name} className="aspect-[4/3] w-full rounded-none object-cover" />
      <CardHeader className="space-y-2">
        <CardTitle className="text-xl text-foreground">{name}</CardTitle>
        <CardDescription className="text-muted-foreground">Up to {capacity} guests · {sizeLabel}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {amenities.map((item) => (
            <Badge key={item} variant="secondary">
              {item}
            </Badge>
          ))}
        </div>
        <p className="text-lg font-semibold text-primary">${pricePerNight} / night</p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button asChild variant="outline" className="flex-1">
          <Link to={`/rooms/${id}`}>View details</Link>
        </Button>
        <Button asChild className="flex-1">
          <Link to="/check-out">Book now</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}