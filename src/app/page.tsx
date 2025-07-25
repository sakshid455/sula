import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Landmark } from 'lucide-react'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between whitespace-nowrap border-b px-10 py-3">
        <div className="flex items-center gap-4">
          <Landmark className="h-6 w-6 text-primary" />
          <h2 className="text-lg font-bold">Artha Sahayak</h2>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center py-5">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Welcome to Artha Sahayak</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="phone">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="phone">Sign up with phone</TabsTrigger>
                <TabsTrigger value="email">Sign up with email</TabsTrigger>
              </TabsList>
              <TabsContent value="phone" className="pt-4">
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="Enter phone number" required />
                    </div>
                    <Button type="submit" className="w-full asChild">
                        <Link href="/dashboard">Send OTP</Link>
                    </Button>
                </div>
              </TabsContent>
              <TabsContent value="email" className="pt-4">
                 <div className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="m@example.com" required />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" required />
                    </div>
                    <Button type="submit" className="w-full asChild">
                        <Link href="/dashboard">Sign Up</Link>
                    </Button>
                </div>
              </TabsContent>
            </Tabs>
            <div className="mt-4 text-center text-sm">
                Already have an account?
            </div>
             <div className="px-0 py-3">
                 <Button variant="outline" className="w-full asChild">
                    <Link href="/dashboard">Login</Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
