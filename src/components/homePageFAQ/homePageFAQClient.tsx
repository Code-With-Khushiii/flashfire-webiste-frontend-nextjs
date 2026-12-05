"use client";

import { useState } from "react";
import styles from "./homePageFAQ.module.css";
import { FaPlus, FaTimes } from "react-icons/fa";
import { questionsData } from "@/src/data/questionsData";
import { trackButtonClick } from "@/src/utils/PostHogTracking";

export type HomePageFAQProps = {
  title?: string;
  subtitle?: string;
  questions?: { question: string; answer: string }[];
};

export default function HomePageFAQClient({
  title = "FAQs About Our  Job Application Platform",
  subtitle = "We get it,  job search can sound complex. Here’s everything explained, plain and simple.",
  questions = questionsData,
}: HomePageFAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.faqSection}>
      <div id="faq-header" className={styles.header}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className={styles.faqContainer}>
        {questions.map((faq, index) => (
          <div
            key={index}
            className={`${styles.faqItem} ${
              activeIndex === index ? styles.active : ""
            }`}
          >
            <button
              className={styles.faqQuestion}
              data-faq-question
              onClick={() => {
                handleToggle(index);
                trackButtonClick(`FAQ ${index + 1}`, "faq_item", "link", {
                  button_location: "faq_section",
                  faq_question: faq.question,
                  faq_index: index + 1
                });
              }}
            >
              <span>{faq.question}</span>
              <span className={styles.icon}>
                {activeIndex === index ? <FaTimes /> : <FaPlus />}
              </span>
            </button>

            {activeIndex === index && (
              <div className={styles.faqAnswer}>
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
