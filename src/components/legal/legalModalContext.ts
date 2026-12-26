import { createContext, useContext } from "react";

export type LegalTab = "privacy" | "security" | "terms";

export type LegalModalContextValue = {
  openLegal: (tab?: LegalTab) => void;
  closeLegal: () => void;
};

export const LegalModalContext = createContext<LegalModalContextValue>({
  openLegal: () => {},
  closeLegal: () => {},
});

export const useLegalModal = () => useContext(LegalModalContext);
