'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CreditScoreForm } from '@/components/credit-score-form';

const scoreHistoryData = [
  { month: 'Jan', score: 680 },
  { month: 'Feb', score: 695 },
  { month: 'Mar', score: 710 },
  { month: 'Apr', score: 705 },
  { month: 'May', score: 720 },
  { month: 'Jun', score: 730 },
];

export default function CreditScorePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Credit Score</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="flex flex-col items-center justify-center text-center p-6">
            <CardHeader className="p-0">
              <CardDescription>Your Current Credit Score</CardDescription>
              <CardTitle className="text-7xl font-bold text-primary">730</CardTitle>
            </CardHeader>
            <CardContent className="p-0 mt-2">
              <p className="font-semibold text-green-600">Excellent</p>
              <p className="text-xs text-muted-foreground">Updated on 1st July, 2024</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Score History</CardTitle>
              <CardDescription>Your credit score trend over the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={scoreHistoryData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={[600, 800]}/>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      borderColor: "hsl(var(--border))"
                    }}
                  />
                  <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <CreditScoreForm />
        </div>
      </div>
    </div>
  );
}
