
'use client';

import { useContext, useState } from 'react';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function DataPrivacyPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">{t.dataPrivacy_title}</h1>
        <p className="text-muted-foreground">{t.dataPrivacy_description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.dataPrivacy_consentManagement}</CardTitle>
          <CardDescription>{t.dataPrivacy_consentManagementDesc}</CardDescription>
        </CardHeader>
        <CardContent className="divide-y">
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">{t.dataPrivacy_personalizedAds}</p>
                    <p className="text-sm text-muted-foreground">{t.dataPrivacy_personalizedAdsDesc}</p>
                </div>
                <Switch defaultChecked/>
            </div>
            <div className="flex items-center justify-between py-4">
                <div>
                    <p className="font-medium">{t.dataPrivacy_dataSharing}</p>
                    <p className="text-sm text-muted-foreground">{t.dataPrivacy_dataSharingDesc}</p>
                </div>
                <Switch />
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>{t.dataPrivacy_dataDeletion}</CardTitle>
            <CardDescription>{t.dataPrivacy_dataDeletionDesc}</CardDescription>
        </CardHeader>
        <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">{t.dataPrivacy_requestDeletion}</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{t.dataPrivacy_deletionConfirmTitle}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {t.dataPrivacy_deletionConfirmDesc}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{t.dataPrivacy_cancel}</AlertDialogCancel>
                  <AlertDialogAction onClick={() => console.log("Data deletion requested")}>
                    {t.dataPrivacy_confirm}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </CardContent>
      </Card>

       <div className="flex justify-end">
          <Button>{t.savePreferences}</Button>
        </div>
    </div>
  )
}
