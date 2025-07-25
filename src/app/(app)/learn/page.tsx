import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Image from "next/image"

export default function LearnPage() {
    const modules = [
        {
            title: "Understanding Your Credit Score",
            content: "Your credit score is a number that represents your creditworthiness. It's used by lenders to decide whether to lend you money. Learn about the factors that affect your score, such as payment history, credit utilization, and length of credit history.",
            image: "https://placehold.co/300x200.png",
            hint: "chart graph"
        },
        {
            title: "Types of Loans Explained",
            content: "From personal loans to mortgages, there are many different types of loans available. This module breaks down the most common types, explaining their purposes, terms, and what you need to qualify for each.",
            image: "https://placehold.co/300x200.png",
            hint: "documents money"
        },
        {
            title: "Budgeting 101: Managing Your Money",
            content: "A budget is a plan for how you will spend your money. Creating a budget can help you control your spending, save for your goals, and avoid debt. Discover simple techniques and tools to create a budget that works for you.",
            image: "https://placehold.co/300x200.png",
            hint: "piggybank calculator"
        },
        {
            title: "Navigating Government Financial Schemes",
            content: "Governments offer various schemes to help citizens with housing, education, business, and more. Learn how to find schemes you're eligible for and understand the application process to take full advantage of these opportunities.",
            image: "https://placehold.co/300x200.png",
            hint: "government building"
        },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">Financial Literacy Hub</h1>
                <p className="text-muted-foreground">Empower yourself with financial knowledge.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <div className="flex flex-col">
                    <Card>
                        <CardHeader>
                            <CardTitle>Learning Modules</CardTitle>
                            <CardDescription>Select a topic below to get started.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full">
                                {modules.map((module, index) => (
                                     <AccordionItem value={`item-${index}`} key={index}>
                                        <AccordionTrigger>{module.title}</AccordionTrigger>
                                        <AccordionContent>
                                            {module.content}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {modules.map((module, index) => (
                         <Card key={index} className="overflow-hidden">
                            <Image src={module.image} alt={module.title} width={300} height={200} className="w-full h-32 object-cover" data-ai-hint={module.hint} />
                            <CardHeader className="p-4">
                               <CardTitle className="text-base">{module.title}</CardTitle>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}
