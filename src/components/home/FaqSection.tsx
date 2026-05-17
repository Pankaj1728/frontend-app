'use client';

import { Accordion } from '@mantine/core';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: "What is the first step to study abroad?",
    answer: "The first step is understanding your profile your academic background, budget, and career goals. Based on this, you can shortlist countries and universities. At Students Choice, we help you start with the right direction so you don't waste time or money."
  },
  {
    question: "How do I choose the right university and course?",
    answer: "We assess your academic credentials, career aspirations, and financial plan to curate a personalized list of universities and courses. Our experts provide insights on global rankings, faculty, and post-study opportunities to help you make an informed choice."
  },
  {
    question: "What is the process for securing an education loan?",
    answer: "Our loan experts will evaluate your financial needs and connect you with top banking and NBFC partners. We guide you through the documentation, interest rates, and loan terms to ensure a smooth and hassle-free sanction process."
  },
  {
    question: "Do I need to take IELTS, TOEFL, or other standardized tests?",
    answer: "Most international universities require an English proficiency test such as IELTS, TOEFL, or PTE. Depending on the course and country, you might also need GRE or GMAT. We offer comprehensive counseling on test preparations and waiver possibilities."
  },
  {
    question: "What kind of post-arrival support do you provide?",
    answer: "We offer end-to-end support including accommodation assistance, Forex cards, setting up bank accounts (like UK Bank Account or Block Account in Germany), and navigating the initial settling-in phase in your new country."
  }
];

export function FaqSection() {
  return (
    <section className="w-full bg-white pt-20 pb-8 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-[850px] mx-auto"
      >
        <h2 className="text-center text-[34px] md:text-[40px] font-bold text-[#2D0B5A] mb-12">
          Frequently Asked Questions
        </h2>
        
        <Accordion 
          defaultValue={faqs[0].question}
          classNames={{
            item: 'border-0 border-b border-gray-200 bg-transparent mb-2',
            control: 'py-5 px-2 hover:bg-transparent',
            label: 'text-[17px] md:text-[19px] font-medium text-gray-900',
            content: 'text-[15px] pt-4 pb-6 px-2 text-gray-600 leading-relaxed border-t border-gray-100',
            chevron: 'text-gray-900 w-5 h-5'
          }}
        >
          {faqs.map((faq, index) => (
            <Accordion.Item key={index} value={faq.question}>
              <Accordion.Control>{faq.question}</Accordion.Control>
              <Accordion.Panel>{faq.answer}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}
