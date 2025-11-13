"use client";

import { useEffect, useMemo, useState } from "react";
import { Hero } from "@/components/Hero";
import { Filters } from "@/components/Filters";
import { PromptCard } from "@/components/PromptCard";
import { PromptDetail } from "@/components/PromptDetail";
import type {
  PromptStage,
  PromptTag,
  PromptTemplate,
  PromptTone
} from "@/data/prompts";
import { promptLibrary } from "@/data/prompts";
import styles from "./page.module.css";

type TagOption = PromptTag | "All";
type ToneOption = PromptTone | "All";
type StageOption = PromptStage | "All";

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTag, setActiveTag] = useState<TagOption>("All");
  const [activeTone, setActiveTone] = useState<ToneOption>("All");
  const [activeStage, setActiveStage] = useState<StageOption>("All");
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(
    null
  );

  const tagOptions = useMemo(() => {
    const unique = new Set<PromptTag>();
    promptLibrary.forEach((item) => item.tags.forEach((tag) => unique.add(tag)));
    return Array.from(unique).sort();
  }, []);

  const toneOptions = useMemo(() => {
    const unique = new Set<PromptTone>();
    promptLibrary.forEach((item) => unique.add(item.tone));
    return Array.from(unique).sort();
  }, []);

  const stageOptions = useMemo(() => {
    const unique = new Set<PromptStage>();
    promptLibrary.forEach((item) => unique.add(item.stage));
    return Array.from(unique).sort();
  }, []);

  const filteredPrompts = useMemo(() => {
    return promptLibrary.filter((template) => {
      const matchesSearch =
        searchTerm.trim().length === 0 ||
        [template.title, template.description, template.outcome, template.prompt]
          .join(" ")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesTag =
        activeTag === "All" || template.tags.includes(activeTag);

      const matchesTone =
        activeTone === "All" || template.tone === activeTone;

      const matchesStage =
        activeStage === "All" || template.stage === activeStage;

      return matchesSearch && matchesTag && matchesTone && matchesStage;
    });
  }, [activeStage, activeTag, activeTone, searchTerm]);

  useEffect(() => {
    if (!selectedTemplate && filteredPrompts.length > 0) {
      setSelectedTemplate(filteredPrompts[0]);
    } else if (
      selectedTemplate &&
      !filteredPrompts.some((item) => item.id === selectedTemplate.id)
    ) {
      setSelectedTemplate(filteredPrompts[0] ?? null);
    }
  }, [filteredPrompts, selectedTemplate]);

  return (
    <main className={styles.main}>
      <Hero totalPrompts={promptLibrary.length} />

      <div className={styles.layout}>
        <div className={styles.leftPanel}>
          <Filters
            availableTags={tagOptions}
            availableTones={toneOptions}
            availableStages={stageOptions}
            activeTag={activeTag}
            activeTone={activeTone}
            activeStage={activeStage}
            onTagChange={setActiveTag}
            onToneChange={setActiveTone}
            onStageChange={setActiveStage}
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <div className={styles.resultsHeader}>
            <span>
              {filteredPrompts.length} template
              {filteredPrompts.length === 1 ? "" : "s"}
            </span>
            <button
              className={styles.resetButton}
              onClick={() => {
                setSearchTerm("");
                setActiveTag("All");
                setActiveTone("All");
                setActiveStage("All");
              }}
            >
              Reset filters
            </button>
          </div>

          <div className={styles.grid}>
            {filteredPrompts.map((template) => (
              <PromptCard
                key={template.id}
                data={template}
                isActive={selectedTemplate?.id === template.id}
                onSelect={setSelectedTemplate}
              />
            ))}
            {filteredPrompts.length === 0 && (
              <div className={styles.emptyState}>
                <h3>No templates found</h3>
                <p>
                  Try different filters or search terms to explore the full
                  atlas.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className={styles.detailPanel}>
          <PromptDetail template={selectedTemplate} />
        </div>
      </div>

      <footer className={styles.footer}>
        <div>
          <strong>Need a custom prompt?</strong> Drop your workflow notes into
          the feedback form and we&apos;ll craft a tailored template.
        </div>
        <a
          className={styles.feedbackLink}
          href="https://airtable.com/shrCustomPrompt"
          target="_blank"
          rel="noreferrer"
        >
          Share request →
        </a>
      </footer>
    </main>
  );
}
