import { Outlet } from "react-router-dom";
import Footer from "./Footer"
import Header from "./Header"

export default function Layout() {
  return (
    <div className="min-h-screen w-full min-w-0 bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <Outlet />
      </main>
      <div className="mt-12">
        <Footer />
      </div>
    </div>
  )
}