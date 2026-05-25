
import RoomCard from "../components/RoomCard";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

import { useMemo, useState } from "react";

export default function Rooms() {
    const [filters, setFilters] = useState({
      checkIn: "",
      checkOut: "",
      guests: "2",
      priceRange: "all",
      amenities: "all",
    })
    const handleFilterChange = (
      field: "checkIn" | "checkOut" | "guests" | "priceRange" | "amenities",
      value: string
    ) => {
      setFilters((prev) => ({ ...prev, [field]: value }))
    }
    const resetFilters = () => {
      setFilters({ checkIn: "", checkOut: "", guests: "2", priceRange: "all", amenities: "all" })
    }
    const applyFilters = () => {
      setFilters((prev) => ({ ...prev }))
    }
    const [sortBy, setSortBy] = useState("recommended")
    const rooms = [
      {
        id: "1",
        name: "Ocean View Suite",
        image: "https://pixabay.com/get/g3ad2b622e42058f52347e40bf67bae2dd0f41ea69aef3bf32181e4e2539954c8c12d056ea2a41df3488e5d262c955c4c_640.jpg",
        capacity: 2,
        sizeLabel: "38 m²",
        pricePerNight: 189,
        amenities: ["Wi-Fi", "Breakfast"],
      },
      {
        id: "2",
        name: "City Loft Room",
        image: "https://pixabay.com/get/g95e2114e7ffaefd3ce0b516682493e84055b18f4c325591eb5c9f29ff149126459044a335abaf26a2cf45230cf7f861e579370de7ac30cd43cbeff80febf910b_640.jpg",
        capacity: 3,
        sizeLabel: "44 m²",
        pricePerNight: 149,
        amenities: ["Wi-Fi", "Workspace"],
      },
      {
        id: "3",
        name: "Family Comfort Room",
        image: "https://pixabay.com/get/g554cd439fdb443798fc461d3ef307320341c18cc5db9f01de3a3b4700fbb9c8b52d361dd46fd02414cd064ac3cb1bee0028e86c54e0f88593d255601844bc7ed_640.jpg",
        capacity: 4,
        sizeLabel: "52 m²",
        pricePerNight: 219,
        amenities: ["Breakfast", "Workspace"],
      },
    ]

    const sortedRooms = useMemo(() => {
      if (sortBy === "low-high") {
        return [...rooms].sort((a, b) => a.pricePerNight - b.pricePerNight)
      }
      if (sortBy === "high-low") {
        return [...rooms].sort((a, b) => b.pricePerNight - a.pricePerNight)
      }
      return rooms
    }, [sortBy])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 min-w-0">
          <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">Search available rooms</h1>
      <Card className="rounded-xl border-border shadow-sm">
      <CardContent className="grid gap-4 p-5 md:grid-cols-6">
      <Input type="date" value={filters.checkIn} onChange={(event) => handleFilterChange("checkIn", event.target.value)} className="md:col-span-1" />
      <Input type="date" value={filters.checkOut} onChange={(event) => handleFilterChange("checkOut", event.target.value)} className="md:col-span-1" />
      <Input type="number" min={1} placeholder="Guests" value={filters.guests} onChange={(event) => handleFilterChange("guests", event.target.value)} className="md:col-span-1" />
      <Select value={filters.priceRange} onValueChange={(value) => handleFilterChange("priceRange", value)}>
      <SelectTrigger className="md:col-span-1">
      <SelectValue placeholder="Price range" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All prices</SelectItem>
      <SelectItem value="budget">Budget</SelectItem>
      <SelectItem value="mid">Mid-range</SelectItem>
      <SelectItem value="premium">Premium</SelectItem>
      </SelectContent>
      </Select>
      <Select value={filters.amenities} onValueChange={(value) => handleFilterChange("amenities", value)}>
      <SelectTrigger className="md:col-span-1">
      <SelectValue placeholder="Amenities" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="all">Any amenity</SelectItem>
      <SelectItem value="wifi">Wi-Fi</SelectItem>
      <SelectItem value="breakfast">Breakfast</SelectItem>
      <SelectItem value="workspace">Workspace</SelectItem>
      </SelectContent>
      </Select>
      <div className="md:col-span-1 flex gap-2 md:justify-end">
      <Button variant="outline" onClick={resetFilters}>Reset</Button>
      <Button onClick={applyFilters}>Show Available Rooms</Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Available rooms</h2>
      <div className="w-full md:w-52">
      <Select value={sortBy} onValueChange={setSortBy}>
      <SelectTrigger>
      <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="recommended">Recommended</SelectItem>
      <SelectItem value="low-high">Price: Low to High</SelectItem>
      <SelectItem value="high-low">Price: High to Low</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {sortedRooms.map((room) => (
      <RoomCard
      key={room.id}
      id={room.id}
      name={room.name}
      image={room.image}
      capacity={room.capacity}
      sizeLabel={room.sizeLabel}
      pricePerNight={room.pricePerNight}
      amenities={room.amenities}
      />
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}