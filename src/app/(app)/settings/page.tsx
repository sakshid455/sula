import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { User, Bell, Text, Eye, Moon, HelpCircle, Headset } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const settingsItems = [
    {
      title: "Personal Details",
      description: "Update your personal details",
      icon: <User className="size-6" />,
      href: "/settings/profile"
    },
    {
      title: "Alerts & Reminders",
      description: "Manage your notification preferences",
      icon: <Bell className="size-6" />,
      href: "/settings/notifications"
    }
  ]

  const appSettingsItems = [
     {
      title: "Font Size",
      description: "Adjust font size for better readability",
      icon: <Text className="size-6" />,
    },
    {
      title: "Accessibility",
      description: "Enable high contrast mode for improved visibility",
      icon: <Eye className="size-6" />,
    },
  ]

  const helpAndSupportItems = [
    {
      title: "Help Center",
      description: "Get assistance with the app",
      icon: <HelpCircle className="size-6" />,
    },
    {
      title: "Contact Support",
      description: "Contact our support team",
      icon: <Headset className="size-6" />,
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Settings</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            {settingsItems.map(item => (
              <Link href={item.href} key={item.title}>
                <div className="flex items-center gap-4 py-4 hover:bg-muted/50 -mx-6 px-6 cursor-pointer">
                  <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                    {item.icon}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-base font-medium leading-normal line-clamp-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground leading-normal line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>App Settings</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            {appSettingsItems.map(item => (
                <div className="flex items-center gap-4 py-4" key={item.title}>
                  <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                    {item.icon}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-base font-medium leading-normal line-clamp-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground leading-normal line-clamp-2">{item.description}</p>
                  </div>
                </div>
            ))}
             <div className="flex items-center gap-4 py-4 justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                  <Moon className="size-6" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal line-clamp-1">Dark Mode</p>
                  <p className="text-sm text-muted-foreground leading-normal line-clamp-2">Switch between light and dark themes</p>
                </div>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Help & Support</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            {helpAndSupportItems.map(item => (
                <div className="flex items-center gap-4 py-4" key={item.title}>
                  <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                    {item.icon}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-base font-medium leading-normal line-clamp-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground leading-normal line-clamp-2">{item.description}</p>
                  </div>
                </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button>Save Settings</Button>
        </div>
      </div>
    </div>
  )
}
