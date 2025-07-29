
'use client';

import { useContext, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CreditScoreForm } from '@/components/credit-score-form';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { getCreditScoreAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { LoanAdvisorForm } from '@/components/loan-advisor-form';

const scoreHistoryData = [
  { month: 'Jan', score: 680 },
  { month: 'Feb', score: 695 },
  { month: 'Mar', score: 710 },
  { month: 'Apr', score: 705 },
  { month: 'May', score: 720 },
  { month: 'Jun', score: 730 },
  { month: 'Jul', score: 725 },
  { month: 'Aug', score: 735 },
  { month: 'Sep', score: 740 },
  { month: 'Oct', score: 750 },
  { month: 'Nov', score: 745 },
  { month: 'Dec', score: 760 },
];

interface CreditScoreData {
  score: number;
  provider: string;
  lastUpdated: string;
}

export default function CreditScorePage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [creditScoreData, setCreditScoreData] = useState<CreditScoreData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCreditScore() {
      setIsLoading(true);
      setError(null);
      const result = await getCreditScoreAction({ userId: 'user-123' }); // Using a mock user ID
      if (result.success && result.data) {
        setCreditScoreData(result.data);
      } else {
        setError(result.error || 'Failed to fetch credit score.');
      }
      setIsLoading(false);
    }
    fetchCreditScore();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">{t.creditScore_title}</h1>
        <p className="text-muted-foreground">{t.creditScore_description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t.creditScore_yourScore}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center p-6">
              {isLoading ? (
                <div className="space-y-2 flex flex-col items-center">
                  <Skeleton className="h-20 w-32 rounded-md" />
                  <Skeleton className="h-6 w-24 rounded-md" />
                  <Skeleton className="h-4 w-40 rounded-md" />
                </div>
              ) : error ? (
                 <div className="text-destructive">{error}</div>
              ) : creditScoreData ? (
                <>
                  <div className="text-7xl font-bold text-primary">{creditScoreData.score}</div>
                  <p className="font-semibold text-green-600">{t.creditScore_excellent}</p>
                  <p className="text-xs text-muted-foreground">{`${t.creditScore_updatedOn.replace('1st December, 2024', creditScoreData.lastUpdated)} via ${creditScoreData.provider}`}</p>
                </>
              ) : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t.creditScore_history}</CardTitle>
              <CardDescription>{t.creditScore_historyDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={scoreHistoryData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={[650, 800]}/>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      borderColor: "hsl(var(--border))"
                    }}
                  />
                  <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
                <CardTitle>{t.creditScore_factors}</CardTitle>
            </CardHeader>
            <CardContent className="divide-y">
                <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">{t.creditScore_paymentHistory}</span>
                    <span className="col-span-2 font-medium">35%</span>
                </div>
                <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">{t.creditScore_creditUtilization}</span>
                    <span className="col-span-2 font-medium">30%</span>
                </div>
                <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">{t.creditScore_lengthOfCreditHistory}</span>
                    <span className="col-span-2 font-medium">15%</span>
                </div>
                 <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">{t.creditScore_creditMix}</span>
                    <span className="col-span-2 font-medium">10%</span>
                </div>
                 <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">{t.creditScore_newCredit}</span>
                    <span className="col-span-2 font-medium">10%</span>
                </div>
            </CardContent>
           </Card>

        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <CreditScoreForm />
             <Card>
              <CardHeader>
                <CardTitle>{t.creditScore_advisory}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                    <li>{t.creditScore_advisoryTip1}</li>
                    <li>{t.creditScore_advisoryTip2}</li>
                    <li>{t.creditScore_advisoryTip3}</li>
                    <li>{t.creditScore_advisoryTip4}</li>
                    <li>{t.creditScore_advisoryTip5}</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>{t.creditScore_loanImpact}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {t.creditScore_loanImpactDesc}
                    </p>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="mt-6">
        {creditScoreData && <LoanAdvisorForm creditScore={creditScoreData.score} />}
      </div>
    </div>
  );
}
