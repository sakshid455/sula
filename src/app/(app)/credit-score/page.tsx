
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CreditScoreForm } from '@/components/credit-score-form';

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

export default function CreditScorePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Credit Score</h1>
        <p className="text-muted-foreground">View your current credit score and track your credit score history.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Credit Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center p-6">
               <div className="text-7xl font-bold text-primary">760</div>
               <p className="font-semibold text-green-600">Excellent</p>
               <p className="text-xs text-muted-foreground">Updated on 1st December, 2024</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Credit Score History</CardTitle>
              <CardDescription>Your credit score trend over the last 12 months.</CardDescription>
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
                <CardTitle>Factors Affecting Your Credit Score</CardTitle>
            </CardHeader>
            <CardContent className="divide-y">
                <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">Payment History</span>
                    <span className="col-span-2 font-medium">35%</span>
                </div>
                <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">Credit Utilization</span>
                    <span className="col-span-2 font-medium">30%</span>
                </div>
                <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">Length of Credit History</span>
                    <span className="col-span-2 font-medium">15%</span>
                </div>
                 <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">Credit Mix</span>
                    <span className="col-span-2 font-medium">10%</span>
                </div>
                 <div className="grid grid-cols-3 items-center py-3">
                    <span className="text-muted-foreground">New Credit</span>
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
                <CardTitle>Credit Advisory</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                    <li>Pay your bills on time, every time.</li>
                    <li>Keep your credit utilization below 30%.</li>
                    <li>Avoid opening too many new accounts at once.</li>
                    <li>Regularly check your credit report for errors.</li>
                    <li>Maintain a mix of different credit types.</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Impact of Loan Applications</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Applying for multiple loans within a short period can negatively impact your credit score. Each application triggers a hard inquiry, which can lower your score. It's advisable to space out your loan applications to minimize this impact.
                    </p>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

