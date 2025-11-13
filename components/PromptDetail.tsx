"use client";

import type { PromptTemplate } from "@/data/prompts";
import { useState } from "react";
import styles from "./PromptDetail.module.css";

interface PromptDetailProps {
  template: PromptTemplate | null;
}

export function PromptDetail({ template }: PromptDetailProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle"
  );

  const handleCopy = async () => {
    if (!template) {
      return;
    }

    try {
      await navigator.clipboard.writeText(template.prompt);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2200);
    } catch (error) {
      console.error("Copy failed", error);
      setCopyState("error");
      setTimeout(() => setCopyState("idle"), 2200);
    }
  };

  if (!template) {
    return (
      <aside className={styles.placeholder}>
        <div className={styles.placeholderInner}>
          <h2>Choose a template to view details</h2>
          <p>
            Filter by stage, tone, or outcome to locate the right prompt,
            then tap a card to load the full playbook.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className={styles.detail}>
      <header className={styles.header}>
        <span className={styles.stage}>{template.stage}</span>
        <h2>{template.title}</h2>
        <p>{template.outcome}</p>
      </header>

      <div className={styles.chips}>
        <span className={styles.chipPrimary}>{template.tone} tone</span>
        {template.tags.map((tag) => (
          <span key={tag} className={styles.chip}>
            {tag}
          </span>
        ))}
      </div>

      <pre className={styles.promptBlock}>{template.prompt}</pre>

      <div className={styles.actions}>
        <button onClick={handleCopy} className={styles.copyButton}>
          {copyState === "copied"
            ? "Copied ✓"
            : copyState === "error"
            ? "Copy failed"
            : "Copy prompt"}
        </button>
        <div className={styles.helper}>
          {copyState === "idle"
            ? "Copies the entire template to your clipboard."
            : copyState === "copied"
            ? "Ready to paste into your AI workspace."
            : "Try again or copy manually."}
        </div>
      </div>
    </aside>
  );
}
