import { useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "./ui/navigation-menu";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const primaryLinks = [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/rooms" },
    { label: "Checkout", href: "/check-out" },
  ]

  const allLinks = [
    ...primaryLinks,
    ...(isAuthenticated
      ? [{ label: "Dashboard", href: "/dashboard" }]
      : [
          { label: "Login", href: "/login" },
          { label: "Register", href: "/register" },
        ]),
  ]

  const handleAuthAction = () => {
    setIsAuthenticated((prev) => !prev)
    setMobileOpen(false)
    if (isAuthenticated) {
      navigate("/")
      return
    }
    navigate("/dashboard")
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-primary">
          nextjsfullstack
        </Link>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {primaryLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-2 md:flex">
          {!isAuthenticated ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/register">Register</Link>
              </Button>
            </>
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>NF</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem asChild>
                <Link to="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard">My Reservations</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard">Account Settings</Link>
              </DropdownMenuItem>
              <Separator className="my-1" />
              <DropdownMenuItem onClick={handleAuthAction}>{isAuthenticated ? "Logout" : "Demo Login"}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <nav className="mt-8 flex flex-col gap-2">
              {allLinks.map((link) => (
                <Button key={link.href} variant={location.pathname === link.href ? "secondary" : "ghost"} className="justify-start" asChild>
                  <Link to={link.href} onClick={() => setMobileOpen(false)}>
                    {link.label}
                  </Link>
                </Button>
              ))}
              <Separator className="my-2" />
              <Button variant="outline" onClick={handleAuthAction}>
                {isAuthenticated ? "Logout" : "Demo Login"}
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}