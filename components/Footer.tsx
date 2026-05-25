import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-foreground">nextjsfullstack</h3>
          <p className="text-sm text-muted-foreground">Book trusted rooms, manage reservations, and checkout securely.</p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Explore</h4>
          <div className="flex flex-col items-start gap-2">
            <Button asChild variant="link" className="h-auto p-0 text-muted-foreground">
              <Link to="/rooms">Rooms</Link>
            </Button>
            <Button asChild variant="link" className="h-auto p-0 text-muted-foreground">
              <Link to="/check-out">Checkout</Link>
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Account</h4>
          <div className="flex flex-col items-start gap-2">
            <Button asChild variant="link" className="h-auto p-0 text-muted-foreground">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild variant="link" className="h-auto p-0 text-muted-foreground">
              <Link to="/register">Register</Link>
            </Button>
            <Button asChild variant="link" className="h-auto p-0 text-muted-foreground">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
      <Separator />
      <div className="mx-auto w-full max-w-7xl px-4 py-4 md:px-6">
        <p className="text-sm text-muted-foreground">© 2026 nextjsfullstack. All rights reserved.</p>
      </div>
    </footer>
  )
}