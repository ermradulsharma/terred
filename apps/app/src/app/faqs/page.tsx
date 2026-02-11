// pages/faq.tsx

import { FC } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

interface FAQ {
  question: string;
  answer: string;
}

const faqData: FAQ[] = [
  {
    question:
      'Why use Anomang Gua Sha instead of just massaging with my hands?',
    answer:
      'Anomang Gua Sha provides a deeper massage without straining your hands. It gets to the sensitive areas, and helps improve circulation and skin elasticity.',
  },
  {
    question: 'Is Anomang oil safe for sensitive skin?',
    answer:
      "Yes, it's made from natural oils that are gentle and best for sensitive skin.",
  },
  {
    question: 'Can pregnant women use Anomang oil?',
    answer:
      'As always, please consult your doctor before use. "Gua Sha" can be safe, but medical guidance is recommended.',
  },
  {
    question: 'What are the benefits of using oil with Gua Sha?',
    answer:
      'Oil reduces friction between the tool and skin, and enables the massage to work well while reducing discomfort.',
  },
  {
    question: 'How do I clean and store Anomang Gua Sha?',
    answer:
      'Clean with a soft cloth dampened, dry it afterward, and store it in a dry place away from direct sunlight.',
  },
];

const FAQPage: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">FAQs</h1>
        <div className="text-center mb-8">
          <span className="text-lg font-medium  px-4 py-2 rounded">
            Frequently asked questions
          </span>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0">
          {faqData.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-bold hov">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default FAQPage;
