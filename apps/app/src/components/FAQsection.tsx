import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const FAQSection: React.FC = () => {
  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-6 w-full">
        Frequently Asked Questions
      </h2>
      <Accordion
        type="single"
        collapsible
        className="w-full  lg:max-w-7xl mx-auto bg-[#f5f4f4] rounded-lg  space-y-3"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg font-medium text-gray-900 px-6 py-4 border-b border-gray-200">
            Are the products cruelty-free?
          </AccordionTrigger>
          <AccordionContent className="px-6 py-4 text-gray-700">
            Yes, all of our products are 100% cruelty-free. We ensure that no
            animal testing is involved.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-lg font-medium text-gray-900 px-6 py-4 border-b border-gray-200">
            How do I choose the right product?
          </AccordionTrigger>
          <AccordionContent className="px-6 py-4 text-gray-700">
            You can refer to our product guide or consult with our customer
            support to find the perfect product for your needs.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="text-lg font-medium text-gray-900 px-6 py-4">
            What ingredients are in the products?
          </AccordionTrigger>
          <AccordionContent className="px-6 py-4 text-gray-700">
            Our products are made with high-quality, natural ingredients. Please
            refer to each product label for detailed information.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default FAQSection;
