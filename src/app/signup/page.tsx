
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
          <h2 className="text-lg font-bold">FinApp</h2>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center py-5">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-center mb-6">Welcome to FinApp</h2>
          <Tabs defaultValue="phone" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-transparent border-b rounded-none p-0">
              <TabsTrigger value="phone" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none bg-transparent">Sign up with phone</TabsTrigger>
              <TabsTrigger value="email" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none bg-transparent">Sign up with email</TabsTrigger>
            </TabsList>
            <TabsContent value="phone" className="pt-6">
              <div className="space-y-4">
                  <div className="grid gap-2">
                      <Input id="phone" type="tel" placeholder="Enter phone number" required className="h-12 bg-secondary border-none" />
                  </div>
                  <div className="grid gap-2">
                      <Input id="otp" placeholder="Enter OTP" required className="h-12 bg-secondary border-none" />
                  </div>
                  <Button type="submit" className="w-full h-12 text-base asChild">
                      <Link href="/dashboard">Send OTP</Link>
                  </Button>
              </div>
            </TabsContent>
            <TabsContent value="email" className="pt-6">
               <div className="grid gap-4">
                  <div className="grid gap-2">
                      <Input id="email" type="email" placeholder="m@example.com" required className="h-12 bg-secondary border-none"/>
                  </div>
                  <div className="grid gap-2">
                      <Input id="password" type="password" placeholder="Password" required className="h-12 bg-secondary border-none" />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age">Age</Label>
                        <Input id="age" type="number" placeholder="e.g., 30" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income">Annual Income (₹)</Label>
                        <Input id="income" type="number" placeholder="e.g., 500000" />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession">Profession</Label>
                        <Select>
                            <SelectTrigger id="profession">
                                <SelectValue placeholder="Select profession" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="salaried">Salaried</SelectItem>
                                <SelectItem value="business">Business</SelectItem>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" placeholder="e.g., New York" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language">Language</Label>
                        <Select>
                            <SelectTrigger id="language">
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="hi">Hindi</SelectItem>
                                <SelectItem value="es">Spanish</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base asChild">
                      <Link href="/dashboard">Sign Up</Link>
                  </Button>
              </div>
            </TabsContent>
          </Tabs>
          <div className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?
          </div>
           <div className="px-0 py-3">
               <Button variant="secondary" className="w-full h-12 text-base asChild">
                  <Link href="/login">Login</Link>
              </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
