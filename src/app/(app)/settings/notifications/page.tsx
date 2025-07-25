
'use client';

import { useContext } from 'react';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

export default function NotificationsPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">{t.notifications_title}</h1>
        <p className="text-muted-foreground">{t.notifications_description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.notifications_emiReminders}</CardTitle>
          <CardDescription>{t.notifications_emiRemindersDesc}</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="grid max-w-md gap-2">
            <Label htmlFor="reminder-days">{t.notifications_remindMeBefore}</Label>
            <Select defaultValue="3">
              <SelectTrigger id="reminder-days">
                <SelectValue placeholder={t.notifications_selectDays} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">{t.notifications_day(1)}</SelectItem>
                <SelectItem value="2">{t.notifications_day(2)}</SelectItem>
                <SelectItem value="3">{t.notifications_day(3)}</SelectItem>
                <SelectItem value="5">{t.notifications_day(5)}</SelectItem>
                <SelectItem value="7">{t.notifications_day(7)}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t.notifications_notificationChannels}</CardTitle>
          <CardDescription>{t.notifications_notificationChannelsDesc}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="in-app" defaultChecked />
            <Label htmlFor="in-app" className="font-normal">{t.notifications_inApp}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="email" defaultChecked />
            <Label htmlFor="email" className="font-normal">{t.notifications_email}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="sms" />
            <Label htmlFor="sms" className="font-normal">{t.notifications_sms}</Label>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>{t.notifications_smartAlerts}</CardTitle>
            <CardDescription>{t.notifications_smartAlertsDesc}</CardDescription>
        </CardHeader>
        <CardContent className="divide-y">
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">{t.notifications_upcomingEMI}</p>
                    <p className="text-sm text-muted-foreground">{t.notifications_upcomingEMIDesc}</p>
                </div>
                <Switch defaultChecked/>
            </div>
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">{t.notifications_schemeDeadlines}</p>
                    <p className="text-sm text-muted-foreground">{t.notifications_schemeDeadlinesDesc}</p>
                </div>
                <Switch defaultChecked/>
            </div>
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">{t.notifications_interestRateChanges}</p>
                    <p className="text-sm text-muted-foreground">{t.notifications_interestRateChangesDesc}</p>
                </div>
                <Switch defaultChecked/>
            </div>
             <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">{t.notifications_newRelevantProducts}</p>
                    <p className="text-sm text-muted-foreground">{t.notifications_newRelevantProductsDesc}</p>
                </div>
                <Switch defaultChecked/>
            </div>
        </CardContent>
      </Card>

       <div className="flex justify-end">
          <Button>{t.savePreferences}</Button>
        </div>
    </div>
  )
}

    