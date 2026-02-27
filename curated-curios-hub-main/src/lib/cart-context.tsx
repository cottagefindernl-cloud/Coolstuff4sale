import React, { createContext, useContext, useState } from "react";

interface InquiryContextType {
  inquiryItemId: string | null;
  setInquiryItemId: (id: string | null) => void;
}

const InquiryContext = createContext<InquiryContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [inquiryItemId, setInquiryItemId] = useState<string | null>(null);

  return (
    <InquiryContext.Provider value={{ inquiryItemId, setInquiryItemId }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used within CartProvider");
  return ctx;
}

// Keep backward compatibility
export function useCart() {
  return {
    items: [] as any[],
    addItem: () => {},
    removeItem: () => {},
    clearCart: () => {},
    total: 0,
    itemCount: 0,
    isOpen: false,
    setIsOpen: (_open: boolean) => {},
  };
}
