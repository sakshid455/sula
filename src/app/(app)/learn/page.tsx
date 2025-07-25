import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, FileText, Percent, ShieldCheck, History, CreditCard, Home, Briefcase, GraduationCap, PiggyBank, LineChart, Calendar } from "lucide-react"

export default function LearnPage() {
    const understandingLoans = [
        {
            title: "EMI Explained",
            description: "Learn about Equated Monthly Installments and how they work.",
            icon: <DollarSign className="size-6" />
        },
        {
            title: "Loan Processing Fees",
            description: "Understand the fees associated with loan applications.",
            icon: <FileText className="size-6" />
        },
        {
            title: "Interest Rates",
            description: "Explore different types of interest rates and their impact.",
            icon: <Percent className="size-6" />
        }
    ];

    const creditScoreEducation = [
        {
            title: "What is a Credit Score?",
            description: "Discover the importance of your credit score in financial decisions.",
            icon: <ShieldCheck className="size-6" />
        },
        {
            title: "Improving Your Credit Score",
            description: "Tips and strategies to boost your creditworthiness.",
            icon: <History className="size-6" />
        },
        {
            title: "Credit Score Factors",
            description: "Learn about the key elements that influence your credit score.",
            icon: <CreditCard className="size-6" />
        }
    ];

    const governmentSchemes = [
        {
            title: "Housing Schemes",
            description: "Explore government initiatives to help you own a home.",
            icon: <Home className="size-6" />
        },
        {
            title: "Business Loans",
            description: "Find out about schemes supporting small and medium businesses.",
            icon: <Briefcase className="size-6" />
        },
        {
            title: "Education Loans",
            description: "Learn about financial aid options for higher education.",
            icon: <GraduationCap className="size-6" />
        }
    ];

    const financialPlanning = [
        {
            title: "Savings Strategies",
            description: "Effective ways to save money and achieve your financial goals.",
            icon: <PiggyBank className="size-6" />
        },
        {
            title: "Investment Basics",
            description: "Introduction to different investment options and risk management.",
            icon: <LineChart className="size-6" />
        },
        {
            title: "Budgeting Tips",
            description: "Create and manage a budget to track expenses and save effectively.",
            icon: <Calendar className="size-6" />
        }
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">Financial Literacy Hub</h1>
                <p className="text-muted-foreground">Empower yourself with financial knowledge.</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">Understanding Loans</h2>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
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
                <h2 className="text-2xl font-bold font-headline mb-4">Credit Score Education</h2>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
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
                <h2 className="text-2xl font-bold font-headline mb-4">Government Schemes</h2>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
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
                <h2 className="text-2xl font-bold font-headline mb-4">Financial Planning</h2>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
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
