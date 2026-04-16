import { useInView } from "@/hooks/useInView";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What technologies do you specialize in?",
    a: "I specialize in Flutter and Dart for cross-platform mobile development. I also have experience with Firebase, REST APIs, GraphQL, and various state management solutions like Riverpod, BLoC, and Provider.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Absolutely! I love working with startups and small businesses to bring their app ideas to life. From MVP development to full-scale applications, I adapt my approach to fit your needs and budget.",
  },
  {
    q: "What is your development process like?",
    a: "I follow an agile approach: understand requirements, create wireframes/prototypes, develop in iterative sprints, conduct thorough testing, and deploy. Communication is key — I provide regular updates throughout the process.",
  },
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on complexity. A simple app might take 4-6 weeks, while more complex applications can take 2-4 months. I always provide a detailed timeline estimate after understanding your requirements.",
  },
  {
    q: "Do you provide ongoing support and maintenance?",
    a: "Yes! I offer ongoing support packages that include bug fixes, feature updates, performance optimization, and keeping your app compatible with the latest OS versions.",
  },
];

const FAQSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section className="py-24">
      <div className="section-container" ref={ref}>
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2">
            <span className="text-primary text-sm font-medium">✦ Frequently Asked Questions</span>
            <h2
              className={`text-3xl sm:text-4xl font-bold mt-3 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Frequently Asked{" "}
              <span className="font-serif italic text-primary">Questions</span>
            </h2>
            <p className="text-muted-foreground mt-4">
              Get answers to common questions about my services and process.
            </p>
          </div>

          <div
            className={`md:col-span-3 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="bg-card rounded-2xl border border-border px-6 data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="text-foreground font-medium text-sm hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
