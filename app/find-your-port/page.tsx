"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { QuizStep } from "@/components/QuizStep/QuizStep";
import styles from "./page.module.css";

const QUIZ_STEPS = [
  {
    question: "What flavors do you enjoy?",
    subtitle: "Pick the profile that appeals most",
    options: [
      {
        label: "Rich & Fruity",
        description: "Dark berries, plum, cherry, chocolate",
        value: "fruity",
      },
      {
        label: "Nutty & Caramel",
        description: "Butterscotch, walnut, dried fruit, toffee",
        value: "nutty",
      },
      {
        label: "Fresh & Light",
        description: "Citrus, floral, crisp, refreshing",
        value: "fresh",
      },
      {
        label: "Complex & Aged",
        description: "Tobacco, leather, spice, layers of flavor",
        value: "complex",
      },
    ],
  },
  {
    question: "What's the occasion?",
    subtitle: "This helps us match the right style",
    options: [
      {
        label: "After Dinner",
        description: "Relaxing with dessert or cheese",
        value: "dessert",
      },
      {
        label: "Casual Sipping",
        description: "Everyday enjoyment, no fuss",
        value: "casual",
      },
      {
        label: "Special Celebration",
        description: "Birthday, anniversary, milestone",
        value: "special",
      },
      {
        label: "Gift",
        description: "Impressive bottle for someone special",
        value: "gift",
      },
    ],
  },
  {
    question: "What's your budget?",
    subtitle: "Per bottle, roughly",
    options: [
      {
        label: "Under $20",
        description: "Great value everyday ports",
        value: "budget",
      },
      {
        label: "$20 - $50",
        description: "Premium quality, excellent selection",
        value: "mid",
      },
      {
        label: "$50 - $100",
        description: "Top-tier, aged, special bottles",
        value: "premium",
      },
      {
        label: "$100+",
        description: "Exceptional, collectible, rare",
        value: "luxury",
      },
    ],
  },
  {
    question: "How experienced are you with port?",
    subtitle: "We'll calibrate our picks",
    options: [
      {
        label: "Brand New",
        description: "Never tried port, excited to start",
        value: "beginner",
      },
      {
        label: "Tried a Few",
        description: "Had port a handful of times",
        value: "intermediate",
      },
      {
        label: "Regular Drinker",
        description: "Know what I like, exploring more",
        value: "experienced",
      },
      {
        label: "Enthusiast",
        description: "Deep knowledge, seeking the exceptional",
        value: "expert",
      },
    ],
  },
];

interface Recommendation {
  category: string;
  categorySlug: string;
  wines: string[];
  reason: string;
}

function getRecommendations(answers: (string | null)[]): Recommendation[] {
  const [flavor, occasion, budget, experience] = answers;
  const recs: Recommendation[] = [];

  if (flavor === "fruity" && budget === "budget") {
    recs.push({
      category: "Ruby Port",
      categorySlug: "ruby-port",
      wines: ["grahams-six-grapes-reserve", "fonseca-bin-27-reserve"],
      reason: "Rich fruit flavors at an accessible price point.",
    });
  }

  if (flavor === "nutty" || flavor === "complex") {
    if (budget === "mid" || budget === "premium") {
      recs.push({
        category: "Tawny Port",
        categorySlug: "tawny-port",
        wines: ["grahams-20-year-tawny", "taylors-20-year-tawny"],
        reason: "Beautifully aged with the nutty, caramel complexity you prefer.",
      });
    } else if (budget === "budget") {
      recs.push({
        category: "Tawny Port",
        categorySlug: "tawny-port",
        wines: ["grahams-10-year-tawny", "warres-otima-10-year-tawny"],
        reason: "10-year tawnies offer wonderful nuttiness at a friendlier price.",
      });
    } else {
      recs.push({
        category: "Tawny Port",
        categorySlug: "tawny-port",
        wines: ["grahams-30-year-tawny", "taylors-30-year-tawny"],
        reason: "Extraordinary aged tawnies with decades of complexity in every sip.",
      });
    }
  }

  if (flavor === "fresh") {
    recs.push({
      category: "White Port",
      categorySlug: "white-port",
      wines: ["churchill-dry-white-port", "taylors-chip-dry-white"],
      reason: "Crisp and refreshing — perfect with tonic over ice.",
    });
    recs.push({
      category: "Ros\u00e9 Port",
      categorySlug: "rose-port",
      wines: ["croft-pink-rose-port", "offley-rose-port"],
      reason: "Light, fruity, and wonderfully chilled for warm weather.",
    });
  }

  if (occasion === "special" || budget === "luxury") {
    recs.push({
      category: "Vintage Port",
      categorySlug: "vintage-port",
      wines: ["taylors-vintage-2017", "fonseca-vintage-2017"],
      reason: "The pinnacle of port — declared vintage years from legendary producers.",
    });
  }

  if ((experience === "beginner" || experience === "intermediate") && recs.length === 0) {
    recs.push({
      category: "LBV Port",
      categorySlug: "lbv-port",
      wines: ["grahams-lbv", "taylors-lbv"],
      reason: "The ideal starting point — quality, character, and ready to drink.",
    });
  }

  if (occasion === "gift" && budget !== "budget") {
    recs.push({
      category: "Colheita Port",
      categorySlug: "colheita-port",
      wines: ["kopke-colheita-1998", "grahams-colheita-1994"],
      reason: "Single harvest tawnies make memorable, personal gifts.",
    });
  }

  if (recs.length === 0) {
    recs.push({
      category: "LBV Port",
      categorySlug: "lbv-port",
      wines: ["grahams-lbv", "niepoort-lbv"],
      reason: "A versatile choice that delivers quality across the board.",
    });
  }

  return recs.slice(0, 3);
}

export default function FindYourPort() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(
    new Array(QUIZ_STEPS.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);

  const recommendations = useMemo(
    () => (showResults ? getRecommendations(answers) : []),
    [showResults, answers]
  );

  const handleSelect = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[step] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (step === QUIZ_STEPS.length - 1) {
      setShowResults(true);
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers(new Array(QUIZ_STEPS.length).fill(null));
    setShowResults(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {!showResults ? (
          <QuizStep
            step={step}
            totalSteps={QUIZ_STEPS.length}
            question={QUIZ_STEPS[step].question}
            subtitle={QUIZ_STEPS[step].subtitle}
            options={QUIZ_STEPS[step].options}
            selected={answers[step]}
            onSelect={handleSelect}
            onNext={handleNext}
            onBack={handleBack}
          />
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={styles.results}
            >
              <h1 className={styles.resultsTitle}>Your Perfect Port</h1>
              <p className={styles.resultsSubtitle}>
                Based on your preferences, here&apos;s what we recommend:
              </p>

              <div className={styles.recommendations}>
                {recommendations.map((rec, i) => (
                  <motion.div
                    key={rec.categorySlug}
                    className={styles.recCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <span className={styles.recBadge}>
                      {i === 0
                        ? "Top Pick"
                        : i === 1
                        ? "Also Great"
                        : "Worth Trying"}
                    </span>
                    <h3 className={styles.recCategory}>{rec.category}</h3>
                    <p className={styles.recReason}>{rec.reason}</p>
                    <div className={styles.recWines}>
                      {rec.wines.map((slug) => (
                        <Link
                          key={slug}
                          href={`/${rec.categorySlug}/${slug}`}
                          className={styles.recWineLink}
                        >
                          {slug.replace(/-/g, " ")} &rarr;
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/${rec.categorySlug}`}
                      className={styles.recViewAll}
                    >
                      View All {rec.category} &rarr;
                    </Link>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={handleRestart}
                className={styles.restartButton}
              >
                Take Quiz Again
              </button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
