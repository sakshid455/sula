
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
        <div className="w-full max-w-md p-6">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold">Welcome to FinApp</h2>
            <p className="text-muted-foreground">Create an account to get started.</p>
          </div>
          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">Sign up with Email</TabsTrigger>
              <TabsTrigger value="phone">Sign up with Phone</TabsTrigger>
            </TabsList>
            <TabsContent value="email" className="pt-6">
               <div className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="m@example.com" required />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" placeholder="Password" required />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age-email">Age</Label>
                        <Input id="age-email" type="number" placeholder="e.g., 30" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income-email">Annual Income (₹)</Label>
                        <Input id="income-email" type="number" placeholder="e.g., 500000" />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession-email">Profession</Label>
                        <Select>
                            <SelectTrigger id="profession-email">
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
                        <Label htmlFor="location-email">Location</Label>
                        <Input id="location-email" placeholder="e.g., New York" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language-email">Language</Label>
                        <Select>
                            <SelectTrigger id="language-email">
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                  <SelectItem value="en">English</SelectItem>
                                  <SelectItem value="hi">Hindi</SelectItem>
                                  <SelectItem value="ta">Tamil</SelectItem>
                                  <SelectItem value="mr">Marathi</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base asChild">
                      <Link href="/dashboard">Sign Up</Link>
                  </Button>
              </div>
            </TabsContent>
            <TabsContent value="phone" className="pt-6">
              <div className="space-y-4">
                  <div className="grid gap-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="Enter phone number" required />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="otp">OTP</Label>
                      <Input id="otp" placeholder="Enter OTP" required />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age-phone">Age</Label>
                        <Input id="age-phone" type="number" placeholder="e.g., 30" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income-phone">Annual Income (₹)</Label>
                        <Input id="income-phone" type="number" placeholder="e.g., 500000" />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession-phone">Profession</Label>
                        <Select>
                            <SelectTrigger id="profession-phone">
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
                        <Label htmlFor="location-phone">Location</Label>
                        <Input id="location-phone" placeholder="e.g., New York" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language-phone">Language</Label>
                        <Select>
                            <SelectTrigger id="language-phone">
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                  <SelectItem value="en">English</SelectItem>
                                  <SelectItem value="hi">Hindi</SelectItem>
                                  <SelectItem value="ta">Tamil</SelectItem>
                                  <SelectItem value="mr">Marathi</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base asChild">
                      <Link href="/dashboard">Verify OTP & Sign Up</Link>
                  </Button>
              </div>
            </TabsContent>
          </Tabs>
          <div className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:underline">
                  Login
              </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
