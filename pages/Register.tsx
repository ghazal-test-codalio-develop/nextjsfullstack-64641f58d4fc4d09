

import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    })
    const handleChange = (field: "name" | "email" | "password" | "confirmPassword", value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }))
    }
    const handleSubmit = () => {
      if (!form.acceptTerms) {
        return
      }
      navigate("/dashboard")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 py-8 min-w-0">
          <section className="mx-auto w-full max-w-md">
      <Card className="rounded-xl border-border shadow-sm">
      <CardHeader>
      <CardTitle className="text-2xl text-foreground">Create your account</CardTitle>
      <CardDescription>Join and start booking trusted rooms in minutes.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="name">Name</Label>
      <Input id="name" value={form.name} onChange={(event) => handleChange("name", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={form.email} onChange={(event) => handleChange("email", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={form.password} onChange={(event) => handleChange("password", event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="confirmPassword">Confirm password</Label>
      <Input id="confirmPassword" type="password" value={form.confirmPassword} onChange={(event) => handleChange("confirmPassword", event.target.value)} />
      </div>
      <div className="flex items-center gap-2">
      <Checkbox id="terms" checked={form.acceptTerms} onCheckedChange={(checked) => setForm((prev) => ({ ...prev, acceptTerms: checked === true }))} />
      <Label htmlFor="terms">I agree to the terms and policies</Label>
      </div>
      <Button className="w-full" onClick={handleSubmit}>Register</Button>
      <Separator />
      <Button asChild variant="link" className="w-full text-muted-foreground">
      <Link to="/login">Already have an account? Login</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}