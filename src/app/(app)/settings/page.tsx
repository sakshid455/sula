
'use client';

import { useContext } from 'react';
import { useTheme } from 'next-themes';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { User, Bell, Text, Eye, Moon, HelpCircle, Headset, Lock } from "lucide-react"
import Link from "next/link"
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

export default function SettingsPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const { theme, setTheme } = useTheme();

  const handleFontSizeChange = (size: 'sm' | 'base' | 'lg') => {
    document.documentElement.style.fontSize = 
        size === 'sm' ? '14px' :
        size === 'base' ? '16px' :
        '18px';
  }
  
  const handleHighContrastToggle = (isHighContrast: boolean) => {
    if (isHighContrast) {
        document.documentElement.classList.add('high-contrast');
    } else {
        document.documentElement.classList.remove('high-contrast');
    }
  }

  const settingsItems = [
    {
      title: t.settings_personalDetails,
      description: t.settings_personalDetailsDesc,
      icon: <User className="size-6" />,
      href: "/settings/profile"
    },
    {
      title: t.settings_alertsAndReminders,
      description: t.settings_alertsAndRemindersDesc,
      icon: <Bell className="size-6" />,
      href: "/settings/notifications"
    },
     {
      title: t.dataPrivacy_title,
      description: t.dataPrivacy_menuDesc,
      icon: <Lock className="size-6" />,
      href: "/settings/data-privacy"
    }
  ]

  const helpAndSupportItems = [
    {
      title: t.settings_helpCenter,
      description: t.settings_helpCenterDesc,
      icon: <HelpCircle className="size-6" />,
    },
    {
      title: t.settings_contactSupport,
      description: t.settings_contactSupportDesc,
      icon: <Headset className="size-6" />,
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">{t.settings_title}</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{t.settings_personalInfo}</CardTitle>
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
            <CardTitle>{t.settings_appSettings}</CardTitle>
            <CardDescription>{t.settings_appSettingsDesc}</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border">
             <div className="flex items-center gap-4 py-4 justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                        <Text className="size-6" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-base font-medium leading-normal line-clamp-1">{t.settings_fontSize}</p>
                        <p className="text-sm text-muted-foreground leading-normal line-clamp-2">{t.settings_fontSizeDesc}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleFontSizeChange('sm')}>{t.settings_fontSizeSmall}</Button>
                    <Button variant="outline" size="sm" onClick={() => handleFontSizeChange('base')}>{t.settings_fontSizeMedium}</Button>
                    <Button variant="outline" size="sm" onClick={() => handleFontSizeChange('lg')}>{t.settings_fontSizeLarge}</Button>
                </div>
            </div>
             <div className="flex items-center gap-4 py-4 justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                        <Eye className="size-6" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-base font-medium leading-normal line-clamp-1">{t.settings_highContrast}</p>
                        <p className="text-sm text-muted-foreground leading-normal line-clamp-2">{t.settings_highContrastDesc}</p>
                    </div>
                </div>
              <Switch onCheckedChange={handleHighContrastToggle}/>
            </div>
             <div className="flex items-center gap-4 py-4 justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-lg bg-muted shrink-0 size-12 text-muted-foreground">
                  <Moon className="size-6" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal line-clamp-1">{t.settings_darkMode}</p>
                  <p className="text-sm text-muted-foreground leading-normal line-clamp-2">{t.settings_darkModeDesc}</p>
                </div>
              </div>
              <Switch checked={theme === 'dark'} onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t.settings_helpAndSupport}</CardTitle>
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
      </div>
    </div>
  )
}
