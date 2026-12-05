"use client";

import { Language } from "@/types/review";

const languages: { value: Language; label: string }[] = [
  { value: "python", label: "Python" },
  { value: "javascript", label: "JavaScript" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
];

export default function LanguageSelector({ value, onChange }: { value: Language; onChange: (language: Language) => void }) {
  return (
    <select className="language-select" value={value} onChange={(event) => onChange(event.target.value as Language)} aria-label="Programming language">
      {languages.map((language) => <option key={language.value} value={language.value}>{language.label}</option>)}
    </select>
  );
}
