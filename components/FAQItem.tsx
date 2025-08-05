import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
      <CardContent className="p-0">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white mb-2">{question}</h3>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-white" />
          ) : (
            <ChevronDown className="w-5 h-5 text-white" />
          )}
        </div>
        {isOpen && <p className="text-gray-300">{answer}</p>}
      </CardContent>
    </Card>
  );
}
