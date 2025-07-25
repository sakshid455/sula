
'use client';

import { useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, FileText, Percent, ShieldCheck, History, CreditCard, Home, Briefcase, GraduationCap, PiggyBank, LineChart, Calendar } from "lucide-react"
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

export default function LearnPage() {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    
    const understandingLoans = [
        {
            title: t.learn_emiExplained,
            description: t.learn_emiExplainedDesc,
            icon: <DollarSign className="size-6" />
        },
        {
            title: t.learn_processingFees,
            description: t.learn_processingFeesDesc,
            icon: <FileText className="size-6" />
        },
        {
            title: t.learn_interestRates,
            description: t.learn_interestRatesDesc,
            icon: <Percent className="size-6" />
        }
    ];

    const creditScoreEducation = [
        {
            title: t.learn_whatIsCreditScore,
            description: t.learn_whatIsCreditScoreDesc,
            icon: <ShieldCheck className="size-6" />
        },
        {
            title: t.learn_improvingCreditScore,
            description: t.learn_improvingCreditScoreDesc,
            icon: <History className="size-6" />
        },
        {
            title: t.learn_creditScoreFactors,
            description: t.learn_creditScoreFactorsDesc,
            icon: <CreditCard className="size-6" />
        }
    ];

    const governmentSchemes = [
        {
            title: t.learn_housingSchemes,
            description: t.learn_housingSchemesDesc,
            icon: <Home className="size-6" />
        },
        {
            title: t.learn_businessLoans,
            description: t.learn_businessLoansDesc,
            icon: <Briefcase className="size-6" />
        },
        {
            title: t.learn_educationLoans,
            description: t.learn_educationLoansDesc,
            icon: <GraduationCap className="size-6" />
        }
    ];

    const financialPlanning = [
        {
            title: t.learn_savingsStrategies,
            description: t.learn_savingsStrategiesDesc,
            icon: <PiggyBank className="size-6" />
        },
        {
            title: t.learn_investmentBasics,
            description: t.learn_investmentBasicsDesc,
            icon: <LineChart className="size-6" />
        },
        {
            title: t.learn_budgetingTips,
            description: t.learn_budgetingTipsDesc,
            icon: <Calendar className="size-6" />
        }
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">{t.learn_title}</h1>
                <p className="text-muted-foreground">{t.learn_description}</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_understandingLoans}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {understandingLoans.map((item, index) => (
                        <Card key={index}>
                            <CardHeader>
                                {item.icon}
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                                <CardDescription>{item.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_creditScoreEducation}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {creditScoreEducation.map((item, index) => (
                        <Card key={index}>
                            <CardHeader>
                                {item.icon}
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                                <CardDescription>{item.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_governmentSchemes}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {governmentSchemes.map((item, index) => (
                        <Card key={index}>
                            <CardHeader>
                                {item.icon}
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                                <CardDescription>{item.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_financialPlanning}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {financialPlanning.map((item, index) => (
                        <Card key={index}>
                            <CardHeader>
                                {item.icon}
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                                <CardDescription>{item.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}

    