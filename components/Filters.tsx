"use client";

import type {
  PromptStage,
  PromptTag,
  PromptTone
} from "@/data/prompts";
import styles from "./Filters.module.css";

interface FiltersProps {
  availableTags: PromptTag[];
  availableTones: PromptTone[];
  availableStages: PromptStage[];
  activeTag: PromptTag | "All";
  activeTone: PromptTone | "All";
  activeStage: PromptStage | "All";
  onTagChange: (tag: PromptTag | "All") => void;
  onToneChange: (tone: PromptTone | "All") => void;
  onStageChange: (stage: PromptStage | "All") => void;
  searchTerm: string;
  onSearch: (value: string) => void;
}

export function Filters({
  availableTags,
  availableTones,
  availableStages,
  activeTag,
  activeTone,
  activeStage,
  onTagChange,
  onToneChange,
  onStageChange,
  searchTerm,
  onSearch
}: FiltersProps) {
  return (
    <section className={styles.filters}>
      <div className={styles.searchPanel}>
        <label htmlFor="atlas-search" className={styles.label}>
          Search the atlas
        </label>
        <input
          id="atlas-search"
          type="search"
          value={searchTerm}
          placeholder="Try 'vision narrative' or 'growth experiment'"
          onChange={(event) => onSearch(event.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.selectRow}>
        <FilterSelect
          label="Tag"
          value={activeTag}
          options={["All", ...availableTags]}
          onChange={(value) => onTagChange(value as PromptTag | "All")}
        />
        <FilterSelect
          label="Tone"
          value={activeTone}
          options={["All", ...availableTones]}
          onChange={(value) => onToneChange(value as PromptTone | "All")}
        />
        <FilterSelect
          label="Stage"
          value={activeStage}
          options={["All", ...availableStages]}
          onChange={(value) => onStageChange(value as PromptStage | "All")}
        />
      </div>
    </section>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function FilterSelect({
  label,
  value,
  options,
  onChange
}: FilterSelectProps) {
  return (
    <label className={styles.selectLabel}>
      <span>{label}</span>
      <div className={styles.selectShell}>
        <select
          value={value}
          className={styles.select}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}
