'use client';

import { useState, useContext } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Volume2 } from 'lucide-react';
import { textToSpeechAction } from '@/lib/actions';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

interface TextToSpeechButtonProps {
    textToSpeak: string;
}

export function TextToSpeechButton({ textToSpeak }: TextToSpeechButtonProps) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];

    const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
    const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);

    const handleListenClick = async () => {
        if (!textToSpeak) return;
        setIsGeneratingAudio(true);
        setAudioDataUri(null);
        const result = await textToSpeechAction({ text: textToSpeak });
        if (result.success && result.data?.audioDataUri) {
            setAudioDataUri(result.data.audioDataUri);
        }
        setIsGeneratingAudio(false);
    };

    return (
        <div className="flex flex-col items-start">
            <Button onClick={handleListenClick} variant="outline" disabled={isGeneratingAudio}>
                {isGeneratingAudio ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Volume2 className="mr-2 h-4 w-4" />}
                {isGeneratingAudio ? t.loading : t.listen}
            </Button>
            {audioDataUri && (
                <audio controls autoPlay className="mt-2 w-full max-w-[250px] h-10">
                    <source src={audioDataUri} type="audio/wav" />
                    Your browser does not support the audio element.
                </audio>
            )}
        </div>
    );
}
