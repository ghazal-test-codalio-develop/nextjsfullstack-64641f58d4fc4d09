

import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate()
    const [credentials, setCredentials] = useState({ email: "", password: "" })
    const handleChange = (field: "email" | "password", value: string) => {
      setCredentials((prev) => ({ ...prev, [field]: value }))
    }
    const handleSignIn = () => {
      navigate("/dashboard")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 py-8 min-w-0">
          <section className="mx-auto w-full max-w-md">
      <Card className="rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle className="text-2xl text-foreground">Welcome back</CardTitle>
      <CardDescription>Sign in to manage reservations and account settings.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={credentials.email} onChange={(event) => handleChange("email", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={credentials.password} onChange={(event) => handleChange("password", event.target.value)} />
      </div>
      <Button className="w-full" onClick={handleSignIn}>Sign in</Button>
      <Separator />
      <Button asChild variant="link" className="w-full text-muted-foreground">
      <Link to="/register">Create account</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}