'use client';

import { useContext, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, FileText, Percent, ShieldCheck, History, CreditCard, Home, Briefcase, GraduationCap, PiggyBank, LineChart, Calendar, Loader2, Leaf, HeartHandshake, Gauge, X } from "lucide-react"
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
import { articleContents } from '@/lib/article-contents';
import ReactMarkdown from 'react-markdown';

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
    
    // Article dialog state
    const [isArticleDialogOpen, setIsArticleDialogOpen] = useState(false);
    const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
    const [translatedArticleContent, setTranslatedArticleContent] = useState<string>('');
    const [isLoadingArticle, setIsLoadingArticle] = useState(false);
    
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
    
    const handleArticleClick = async (articleId: string) => {
        setSelectedArticle(articleId);
        setIsArticleDialogOpen(true);
        setTranslatedArticleContent('');
        
        const article = articleContents[articleId];
        if (!article) return;
        
        // If English, use the original content
        if (language === 'en') {
            setTranslatedArticleContent(article.content);
            return;
        }
        
        // Otherwise, translate
        setIsLoadingArticle(true);
        const languageName = languageMap[language];
        const prompt = `Translate the following article into ${languageName}. Maintain all markdown formatting, headings, bullet points, and structure. Keep technical terms where appropriate but explain them in ${languageName}.

Article:
${article.content}`;
        
        const result = await getAssistantResponseAction({ query: prompt });
        
        if (result.success && result.data?.response) {
            setTranslatedArticleContent(result.data.response);
        } else {
            setTranslatedArticleContent(article.content); // Fallback to English
        }
        setIsLoadingArticle(false);
    };
    
    // Re-translate article when language changes
    useEffect(() => {
        if (isArticleDialogOpen && selectedArticle) {
            handleArticleClick(selectedArticle);
        }
    }, [language]);
    
    const articles: Article[] = [
        {
            title: language === 'en' ? 'How to Reduce Your EMI Burden' : 
                   language === 'hi' ? 'अपने ईएमआई बोझ को कैसे कम करें' :
                   language === 'ta' ? 'உங்கள் EMI சுமையை எப்படி குறைப்பது' :
                   'तुमचा EMI भार कसा कमी करावा',
            description: language === 'en' ? 'Practical strategies for managing multiple loans and reducing your monthly EMI burden.' :
                        language === 'hi' ? 'कई ऋणों के प्रबंधन और अपने मासिक ईएमआई बोझ को कम करने के लिए व्यावहारिक रणनीतियाँ।' :
                        language === 'ta' ? 'பல கடன்களை நிர்வகிப்பதற்கும் உங்கள் மாதாந்திர EMI சுமையை குறைப்பதற்கும் நடைமுறை உத்திகள்.' :
                        'अनेक कर्जे व्यवस्थापित करण्यासाठी आणि तुमचा मासिक EMI भार कमी करण्यासाठी व्यावहारिक धोरणे.',
            updated: '12 Oct 2023',
            href: '#',
            onClick: () => handleArticleClick('emi-burden')
        },
        {
            title: language === 'en' ? 'Government Schemes You Might Qualify For' :
                   language === 'hi' ? 'सरकारी योजनाएं जिनके लिए आप योग्य हो सकते हैं' :
                   language === 'ta' ? 'நீங்கள் தகுதி பெறக்கூடிய அரசு திட்டங்கள்' :
                   'तुम्ही पात्र असू शकता अशा सरकारी योजना',
            description: language === 'en' ? 'List of government financial assistance programs for students, farmers, and small businesses.' :
                        language === 'hi' ? 'छात्रों, किसानों और छोटे व्यवसायों के लिए सरकारी वित्तीय सहायता कार्यक्रमों की सूची।' :
                        language === 'ta' ? 'மாணவர்கள், விவசாயிகள் மற்றும் சிறு வணிகங்களுக்கான அரசு நிதி உதவி திட்டங்களின் பட்டியல்.' :
                        'विद्यार्थी, शेतकरी आणि लघु व्यवसायांसाठी सरकारी आर्थिक सहाय्य कार्यक्रमांची यादी.',
            updated: '5 Oct 2023',
            href: '#',
            onClick: () => handleArticleClick('government-schemes')
        },
        {
            title: language === 'en' ? 'Difference Between Gold Loan and Personal Loan' :
                   language === 'hi' ? 'गोल्ड लोन और पर्सनल लोन में अंतर' :
                   language === 'ta' ? 'தங்க கடன் மற்றும் தனிநபர் கடன் இடையே வேறுபாடு' :
                   'सोन्याचे कर्ज आणि वैयक्तिक कर्ज यातील फरक',
            description: language === 'en' ? 'Detailed comparison to help you choose the right loan type for your needs.' :
                        language === 'hi' ? 'आपकी आवश्यकताओं के लिए सही ऋण प्रकार चुनने में मदद करने के लिए विस्तृत तुलना।' :
                        language === 'ta' ? 'உங்கள் தேவைகளுக்கு சரியான கடன் வகையை தேர்வு செய்ய உதவும் விரிவான ஒப்பீடு.' :
                        'तुमच्या गरजेसाठी योग्य कर्जाचा प्रकार निवडण्यासाठी तपशीलवार तुलना.',
            updated: '28 Sep 2023',
            href: '#',
            onClick: () => handleArticleClick('gold-vs-personal-loan')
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
            title: language === 'en' ? 'Green Loans' : 
                   language === 'hi' ? 'हरित ऋण' :
                   language === 'ta' ? 'பசுமை கடன்கள்' : 'हरित कर्ज',
            description: language === 'en' ? 'Loans for eco-friendly projects like solar panels, electric vehicles, and sustainable homes.' :
                        language === 'hi' ? 'सौर पैनल, इलेक्ट्रिक वाहन और टिकाऊ घरों जैसी पर्यावरण के अनुकूल परियोजनाओं के लिए ऋण।' :
                        language === 'ta' ? 'சூரிய மின்கலங்கள், மின்சார வாகனங்கள் மற்றும் நிலையான வீடுகள் போன்ற சுற்றுச்சூழல் நட்பு திட்டங்களுக்கான கடன்கள்.' :
                        'सौर पॅनेल, इलेक्ट्रिक वाहने आणि शाश्वत घरे यासारख्या पर्यावरणपूरक प्रकल्पांसाठी कर्जे.',
            icon: <Leaf className="size-6" />
        },
        {
            title: language === 'en' ? 'Impact Investing' :
                   language === 'hi' ? 'प्रभाव निवेश' :
                   language === 'ta' ? 'தாக்க முதலீடு' : 'प्रभाव गुंतवणूक',
            description: language === 'en' ? 'Invest in projects that generate positive social and environmental benefits alongside financial returns.' :
                        language === 'hi' ? 'वित्तीय रिटर्न के साथ-साथ सकारात्मक सामाजिक और पर्यावरणीय लाभ उत्पन्न करने वाली परियोजनाओं में निवेश करें।' :
                        language === 'ta' ? 'நிதி வருவாயுடன் சேர்ந்து நேர்மறை சமூக மற்றும் சுற்றுச்சூழல் நன்மைகளை உருவாக்கும் திட்டங்களில் முதலீடு செய்யுங்கள்.' :
                        'आर्थिक परताव्यासोबत सकारात्मक सामाजिक आणि पर्यावरणीय फायदे निर्माण करणाऱ्या प्रकल्पांमध्ये गुंतवणूक करा.',
            icon: <HeartHandshake className="size-6" />
        },
        {
            title: language === 'en' ? 'ESG Scores' :
                   language === 'hi' ? 'ESG स्कोर' :
                   language === 'ta' ? 'ESG மதிப்பெண்கள்' : 'ESG स्कोअर',
            description: language === 'en' ? 'Understanding Environmental, Social, and Governance ratings to make informed investment decisions.' :
                        language === 'hi' ? 'सूचित निवेश निर्णय लेने के लिए पर्यावरण, सामाजिक और शासन रेटिंग को समझना।' :
                        language === 'ta' ? 'தகவலறிந்த முதலீட்டு முடிவுகளை எடுக்க சுற்றுச்சூழல், சமூக மற்றும் ஆளுமை மதிப்பீடுகளை புரிந்துகொள்ளுதல்.' :
                        'माहितीपूर्ण गुंतवणूक निर्णय घेण्यासाठी पर्यावरणीय, सामाजिक आणि शासन रेटिंग समजून घेणे.',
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

    const currentArticle = selectedArticle ? articleContents[selectedArticle] : null;
    const articleTitle = currentArticle ? (
        language === 'en' ? currentArticle.title :
        selectedArticle === 'emi-burden' ? (
            language === 'hi' ? 'अपने ईएमआई बोझ को कैसे कम करें' :
            language === 'ta' ? 'உங்கள் EMI சுமையை எப்படி குறைப்பது' :
            'तुमचा EMI भार कसा कमी करावा'
        ) :
        selectedArticle === 'government-schemes' ? (
            language === 'hi' ? 'सरकारी योजनाएं जिनके लिए आप योग्य हो सकते हैं' :
            language === 'ta' ? 'நீங்கள் தகுதி பெறக்கூடிய அரசு திட்டங்கள்' :
            'तुम्ही पात्र असू शकता अशा सरकारी योजना'
        ) :
        language === 'hi' ? 'गोल्ड लोन और पर्सनल लोन में अंतर' :
        language === 'ta' ? 'தங்க கடன் மற்றும் தனிநபர் கடன் இடையே வேறுபாடு' :
        'सोन्याचे कर्ज आणि वैयक्तिक कर्ज यातील फरक'
    ) : '';

    return (
        <div className="flex flex-col gap-8">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">{t.learn_title}</h1>
                <p className="text-muted-foreground">{t.learn_description}</p>
            </div>
            
            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">
                    {language === 'en' ? 'Articles' :
                     language === 'hi' ? 'लेख' :
                     language === 'ta' ? 'கட்டுரைகள்' :
                     'लेख'}
                </h2>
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

            {/* Topic explanation dialog */}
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

            {/* Article content dialog */}
            <Dialog open={isArticleDialogOpen} onOpenChange={setIsArticleDialogOpen}>
                <DialogContent className="sm:max-w-[800px] max-h-[90vh]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl pr-8">
                            {articleTitle}
                        </DialogTitle>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-4 top-4"
                            onClick={() => setIsArticleDialogOpen(false)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogHeader>
                    <div className="py-4 max-h-[70vh] overflow-y-auto pr-4">
                        {isLoadingArticle ? (
                            <div className="flex items-center justify-center gap-2 py-8">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span>{t.loading}</span>
                            </div>
                        ) : translatedArticleContent ? (
                            <div className="prose prose-sm max-w-none dark:prose-invert">
                                <ReactMarkdown>{translatedArticleContent}</ReactMarkdown>
                            </div>
                        ) : null}
                    </div>
                    <DialogFooter className='sm:justify-between gap-2 items-center'>
                        {translatedArticleContent && !isLoadingArticle && (
                            <TextToSpeechButton textToSpeak={translatedArticleContent} />
                        )}
                        <Button onClick={() => setIsArticleDialogOpen(false)}>{t.close}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}