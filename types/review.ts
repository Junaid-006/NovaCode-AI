
export type Language = "python" | "javascript" | "java" | "cpp";

export type IssueSeverity = "high" | "medium" | "low";

export interface ReviewIssue {
  severity: IssueSeverity;
  title: string;
  line: number;
  description: string;
  suggestion: string;
}

export interface CodeReview {
  summary: string;
  score: number;
  issues: ReviewIssue[];
  strengths: string[];
  improvedCode: string;
  complexity: {
    time: string;
    space: string;
    explanation: string;
  };
}
export interface ReviewHistoryItem {
  id: string;
  language: Language;
  code: string;
  review: CodeReview;
  createdAt: string;
}
