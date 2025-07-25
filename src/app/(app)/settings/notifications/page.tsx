
'use client';

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Alerts &amp; Reminders</h1>
        <p className="text-muted-foreground">Manage your EMI reminders and stay updated on financial schemes.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>EMI Reminders</CardTitle>
          <CardDescription>Customize the timing for your EMI payment reminders.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="grid max-w-md gap-2">
            <Label htmlFor="reminder-days">Remind me before</Label>
            <Select defaultValue="3">
              <SelectTrigger id="reminder-days">
                <SelectValue placeholder="Select days" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 day</SelectItem>
                <SelectItem value="2">2 days</SelectItem>
                <SelectItem value="3">3 days</SelectItem>
                <SelectItem value="5">5 days</SelectItem>
                <SelectItem value="7">7 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>Choose how you want to receive notifications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="in-app" defaultChecked />
            <Label htmlFor="in-app" className="font-normal">In-App Notifications</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="email" defaultChecked />
            <Label htmlFor="email" className="font-normal">Email Notifications</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="sms" />
            <Label htmlFor="sms" className="font-normal">SMS Notifications</Label>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Smart Alerts</CardTitle>
            <CardDescription>Enable or disable automated alerts for important financial events.</CardDescription>
        </CardHeader>
        <CardContent className="divide-y">
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">Upcoming EMI Due Dates</p>
                    <p className="text-sm text-muted-foreground">Get notified before your EMI due date.</p>
                </div>
                <Switch defaultChecked/>
            </div>
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">Scheme Application Deadlines</p>
                    <p className="text-sm text-muted-foreground">Stay informed about deadlines for government schemes.</p>
                </div>
                <Switch defaultChecked/>
            </div>
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">Interest Rate Changes</p>
                    <p className="text-sm text-muted-foreground">Receive alerts on changes in interest rates for your loans.</p>
                </div>
                <Switch defaultChecked/>
            </div>
             <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">New Relevant Schemes/Loans</p>
                    <p className="text-sm text-muted-foreground">Discover new financial products relevant to your profile.</p>
                </div>
                <Switch defaultChecked/>
            </div>
        </CardContent>
      </Card>

       <div className="flex justify-end">
          <Button>Save Preferences</Button>
        </div>
    </div>
  )
}
