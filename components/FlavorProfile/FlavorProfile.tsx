"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./FlavorProfile.module.css";

const BODY_VALUES: { [key: string]: number } = {
  light: 25,
  medium: 50,
  "medium-full": 75,
  full: 100,
};

const SWEETNESS_VALUES: { [key: string]: number } = {
  dry: 15,
  "off-dry": 40,
  "medium-sweet": 65,
  sweet: 90,
};

interface FlavorProfileProps {
  flavorProfile: string[];
  body: string;
  sweetness: string;
}

export function FlavorProfile({
  flavorProfile,
  body,
  sweetness,
}: FlavorProfileProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className={styles.container} ref={ref}>
      <span className={styles.heading}>Flavor Profile</span>

      <div className={styles.tags}>
        {flavorProfile.map((flavor, i) => (
          <motion.span
            key={flavor}
            className={styles.tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.08, duration: 0.3 }}
          >
            {flavor}
          </motion.span>
        ))}
      </div>

      <div className={styles.attributes}>
        <div className={styles.attribute}>
          <span className={styles.attrLabel}>Body</span>
          <div className={styles.attrBar}>
            <motion.div
              className={styles.attrFill}
              initial={{ width: 0 }}
              animate={
                isInView
                  ? { width: `${BODY_VALUES[body] || 50}%` }
                  : { width: 0 }
              }
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
          <span className={styles.attrValue}>{body}</span>
        </div>

        <div className={styles.attribute}>
          <span className={styles.attrLabel}>Sweetness</span>
          <div className={styles.attrBar}>
            <motion.div
              className={styles.attrFill}
              initial={{ width: 0 }}
              animate={
                isInView
                  ? { width: `${SWEETNESS_VALUES[sweetness] || 50}%` }
                  : { width: 0 }
              }
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
          <span className={styles.attrValue}>{sweetness}</span>
        </div>
      </div>
    </div>
  );
}
