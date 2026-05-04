"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generateFAQSchema } from "@/lib/schema";
import styles from "./FAQ.module.css";

interface FAQProps {
  faqs: { question: string; answer: string }[];
  title?: string;
  variant?: "dark" | "cream";
}

export function FAQ({ faqs, title = "Frequently Asked Questions", variant = "dark" }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) return null;

  const schema = generateFAQSchema(faqs);

  return (
    <div className={`${styles.container} ${variant === "cream" ? styles.cream : ""}`}>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <h2 className={styles.heading}>{title}</h2>
      {faqs.map((faq, index) => (
        <div key={index} className={styles.item}>
          <button
            className={styles.question}
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            aria-expanded={openIndex === index}
          >
            {faq.question}
            <span
              className={`${styles.icon} ${
                openIndex === index ? styles.iconOpen : ""
              }`}
            >
              +
            </span>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                className={styles.answerWrapper}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <p className={styles.answer}>{faq.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
