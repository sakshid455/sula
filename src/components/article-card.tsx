import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface Article {
    title: string;
    description: string;
    updated: string;
    href: string;
    onClick?: () => void;
}

interface ArticleCardProps {
    article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (article.onClick) {
            article.onClick();
        }
    };

    return (
        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleClick}>
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{article.title}</CardTitle>
                        <CardDescription>{article.description}</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleClick}>
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">Updated {article.updated}</p>
            </CardContent>
        </Card>
    );
}