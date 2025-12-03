// components/ui/FAQItem.tsx
import { ReactNode } from "react";

interface FAQItemProps {
  question: string;
  answer: ReactNode;
}

export function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5">
      <p className="text-sm sm:text-base font-semibold text-orange-300">
        {question}
      </p>
      <div className="mt-2 text-xs sm:text-sm text-slate-200 space-y-2">
        {answer}
      </div>
    </div>
  );
}