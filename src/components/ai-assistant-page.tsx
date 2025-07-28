
'use client';

import { useState, useContext } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Loader2, Bot } from 'lucide-react';
import { getAssistantResponseAction } from '@/lib/actions';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AiAssistant() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await getAssistantResponseAction({ query: input });

    if (result.success && result.data) {
      const assistantMessage: Message = { role: 'assistant', content: result.data.response };
      setMessages((prev) => [...prev, assistantMessage]);
    } else {
      const errorMessage: Message = { role: 'assistant', content: result.error || 'Sorry, something went wrong.' };
      setMessages((prev) => [...prev, errorMessage]);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full">
        <div className="space-y-1 mb-6">
            <h1 className="text-3xl font-bold font-headline">{t.aiAssistant_title}</h1>
            <p className="text-muted-foreground">
                {t.aiAssistant_description}
            </p>
        </div>
        <Card className="w-full flex-grow flex flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <CardTitle className="text-lg">{t.aiAssistant_cardTitle}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <ScrollArea className="h-[45vh] pr-4">
              <div className="space-y-4">
                {messages.length === 0 && (
                    <div className="flex justify-center items-center h-full">
                        <p className="text-muted-foreground">{t.aiAssistant_placeholder}</p>
                    </div>
                )}
                {messages.map((message, index) => (
                  <div key={index} className={`flex gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.role === 'assistant' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                    <div className={`rounded-lg px-3 py-2 max-w-[80%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start gap-2">
                     <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                    <div className="rounded-lg px-3 py-2 bg-muted flex items-center">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className='flex-col items-start gap-2'>
            <div className="flex w-full items-center space-x-2">
              <Input
                id="message"
                placeholder={t.aiAssistant_inputPlaceholder}
                className="flex-1"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button type="submit" size="icon" onClick={handleSend} disabled={isLoading}>
                <Send className="h-4 w-4" />
                <span className="sr-only">{t.aiAssistant_send}</span>
              </Button>
            </div>
             <p className="text-xs text-muted-foreground px-1">
              {t.aiAssistant_disclaimer}
            </p>
          </CardFooter>
        </Card>
    </div>
  );
}
