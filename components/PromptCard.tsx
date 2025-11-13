"use client";

import type { PromptTemplate } from "@/data/prompts";
import styles from "./PromptCard.module.css";

interface PromptCardProps {
  data: PromptTemplate;
  isActive: boolean;
  onSelect: (template: PromptTemplate) => void;
}

export function PromptCard({ data, isActive, onSelect }: PromptCardProps) {
  return (
    <button
      onClick={() => onSelect(data)}
      className={`${styles.card} ${isActive ? styles.active : ""}`}
      aria-pressed={isActive}
    >
      <div className={styles.badges}>
        <span className={styles.stage}>{data.stage}</span>
        <span className={styles.duration}>{data.estimatedDuration}</span>
      </div>
      <h3 className={styles.title}>{data.title}</h3>
      <p className={styles.description}>{data.description}</p>
      <div className={styles.metaRow}>
        <span className={styles.tone}>{data.tone} tone</span>
        <div className={styles.tags}>
          {data.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
