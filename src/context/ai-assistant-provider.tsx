
'use client';

import { createContext, useState, ReactNode, useContext } from 'react';

interface AiAssistantContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const AiAssistantContext = createContext<AiAssistantContextType>({
  isOpen: false,
  setIsOpen: () => {},
});

export const AiAssistantProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <AiAssistantContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </AiAssistantContext.Provider>
  );
};

export const useAiAssistant = () => useContext(AiAssistantContext);
