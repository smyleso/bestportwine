"use client";

import { motion, AnimatePresence } from "framer-motion";
import styles from "./QuizStep.module.css";

interface QuizOption {
  label: string;
  description: string;
  value: string;
}

interface QuizStepProps {
  step: number;
  totalSteps: number;
  question: string;
  subtitle: string;
  options: QuizOption[];
  selected: string | null;
  onSelect: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function QuizStep({
  step,
  totalSteps,
  question,
  subtitle,
  options,
  selected,
  onSelect,
  onNext,
  onBack,
}: QuizStepProps) {
  return (
    <div className={styles.container}>
      <div className={styles.progress}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`${styles.progressDot} ${
              i === step
                ? styles.progressDotActive
                : i < step
                ? styles.progressDotDone
                : ""
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className={styles.question}>{question}</h2>
          <p className={styles.subtitle}>{subtitle}</p>

          <div className={styles.options}>
            {options.map((option) => (
              <button
                key={option.value}
                className={`${styles.option} ${
                  selected === option.value ? styles.optionSelected : ""
                }`}
                onClick={() => onSelect(option.value)}
              >
                <span className={styles.optionLabel}>{option.label}</span>
                <span className={styles.optionDesc}>{option.description}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className={styles.nav}>
        <button
          className={`${styles.navButton} ${styles.navBack}`}
          onClick={onBack}
          disabled={step === 0}
          style={{ visibility: step === 0 ? "hidden" : "visible" }}
        >
          Back
        </button>
        <button
          className={`${styles.navButton} ${styles.navNext}`}
          onClick={onNext}
          disabled={!selected}
        >
          {step === totalSteps - 1 ? "See Results" : "Next"}
        </button>
      </div>
    </div>
  );
}
