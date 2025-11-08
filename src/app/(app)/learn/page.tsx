
'use client';

import { useContext, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, FileText, Percent, ShieldCheck, History, CreditCard, Home, Briefcase, GraduationCap, PiggyBank, LineChart, Calendar, Loader2, Leaf, HeartHand, Gauge, ArrowRight } from "lucide-react"
import { LanguageContext, Language } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { getAssistantResponseAction } from '@/lib/actions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { TextToSpeechButton } from '@/components/ui/text-to-speech-button';
import { ArticleCard, type Article } from '@/components/article-card';

interface LearnItem {
    title: string;
    description: string;
    icon: React.ReactNode;
}

const languageMap: Record<Language, string> = {
    en: 'English',
    hi: 'Hindi',
    ta: 'Tamil',
    mr: 'Marathi'
};

export default function LearnPage() {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedTopic, setSelectedTopic] = useState<LearnItem | null>(null);
    const [detailedExplanation, setDetailedExplanation] = useState<string>('');
    const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);
    
    const handleCardClick = async (item: LearnItem) => {
        setSelectedTopic(item);
        setIsDialogOpen(true);
        setIsLoadingExplanation(true);
        setDetailedExplanation('');

        const languageName = languageMap[language];
        const prompt = `Explain the concept of "${item.title}" in simple terms for someone new to finance. The current description is: "${item.description}". Elaborate on this. Please respond in ${languageName}.`;
        const result = await getAssistantResponseAction({ query: prompt });

        if (result.success && result.data?.response) {
            setDetailedExplanation(result.data.response);
        } else {
            setDetailedExplanation(t.learn_explanationError);
        }
        setIsLoadingExplanation(false);
    };
    
    const articles: Article[] = [
        {
            title: 'How to Reduce Your EMI Burden',
            description: 'Practical strategies for managing multiple loans and reducing your monthly EMI burden.',
            updated: '12 Oct 2023',
            href: '#'
        },
        {
            title: 'Government Schemes You Might Qualify For',
            description: 'List of government financial assistance programs for students, farmers, and small businesses.',
            updated: '5 Oct 2023',
            href: '#'
        },
        {
            title: 'Difference Between Gold Loan and Personal Loan',
            description: 'Detailed comparison to help you choose the right loan type for your needs.',
            updated: '28 Sep 2023',
            href: '#'
        }
    ];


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

    const sustainableFinance = [
        {
            title: t.learn_greenLoans,
            description: t.learn_greenLoansDesc,
            icon: <Leaf className="size-6" />
        },
        {
            title: t.learn_impactInvesting,
            description: t.learn_impactInvestingDesc,
            icon: <HeartHand className="size-6" />
        },
        {
            title: t.learn_esgScores,
            description: t.learn_esgScoresDesc,
            icon: <Gauge className="size-6" />
        }
    ];

    const renderCard = (item: LearnItem, index: number) => (
        <Card key={index} className="flex flex-col cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleCardClick(item)}>
            <CardHeader>
                {item.icon}
            </CardHeader>
            <CardContent className="flex-grow">
                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
            </CardContent>
        </Card>
    );

    return (
        <div className="flex flex-col gap-8">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">{t.learn_title}</h1>
                <p className="text-muted-foreground">{t.learn_description}</p>
            </div>
            
            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">Articles</h2>
                <div className="space-y-4">
                    {articles.map((article, index) => (
                        <ArticleCard key={index} article={article} />
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_understandingLoans}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {understandingLoans.map(renderCard)}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_creditScoreEducation}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {creditScoreEducation.map(renderCard)}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_governmentSchemes}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {governmentSchemes.map(renderCard)}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_financialPlanning}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {financialPlanning.map(renderCard)}
                </div>
            </div>

             <div>
                <h2 className="text-2xl font-bold font-headline mb-4">{t.learn_sustainableFinance}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sustainableFinance.map(renderCard)}
                </div>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl flex items-center gap-2">
                           {selectedTopic?.icon} {selectedTopic?.title}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="py-4 max-h-[60vh] overflow-y-auto pr-4">
                        {isLoadingExplanation ? (
                            <div className="flex items-center justify-center gap-2">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span>{t.loading}</span>
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {detailedExplanation}
                            </p>
                        )}
                    </div>
                    <DialogFooter className='sm:justify-between gap-2 items-center'>
                         {!isLoadingExplanation && detailedExplanation ? (
                                <TextToSpeechButton textToSpeak={detailedExplanation} />
                            ) : <div />}
                        <Button onClick={() => setIsDialogOpen(false)}>{t.close}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
