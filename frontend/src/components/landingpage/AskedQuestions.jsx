
import { useState } from "react";

const faqs = [
  {
    question: "How do I join a trip?",
    answer:
      "Browse available trips, open the trip you like, and click the Join Trip button. Depending on the trip settings, the organizer may need to accept your request.",
  },
  {
    question: "Can I chat with other members?",
    answer:
      "Yes! Once you join a trip, you can communicate with other accepted members through the trip's group chat.",
  },
  {
    question: "Can I create my own travel group?",
    answer:
      "Yes. Create a trip, add its destination and dates, choose your visibility, and invite other travelers to join.",
  },
  {
    question: "How are trip organizers different from members?",
    answer:
      "The organizer creates and manages the trip, while members join the group, participate in discussions, and help plan the journey.",
  },
  {
    question: "Can I leave a group after joining?",
    answer:
      "Yes. You can leave a trip whenever you want from its trip workspace.",
  },
  {
    question: "Can I make my trip private?",
    answer:
      "Yes. When creating a trip, you can choose private visibility so that access is limited to invited travelers.",
  },
  {
    question: "Who can see my trip?",
    answer:
      "Public trips can be discovered by other users. Private trips are restricted to people who have been invited or granted access.",
  },
];

export default function AskedQuestions() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#e7efe9] py-[70px]">
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="mb-2 text-xs font-bold tracking-wide text-[#17b98d]">
          FAQ
        </div>

        <h2 className="mb-[30px] font-serif text-[28px] font-semibold">
          Frequently asked questions.
        </h2>

        <div className="grid grid-cols-1 gap-x-10 gap-y-3.5 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-[#e4e1d8] py-3.5"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between text-left text-sm font-medium"
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>

                <span
                  className={`ml-4 text-[#5c6b66] transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-3 pr-6 text-sm leading-6 text-[#5c6b66]">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
