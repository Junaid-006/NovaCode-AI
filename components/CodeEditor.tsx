"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { Language } from "@/types/review";
import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), { ssr: false });

export default function CodeEditor({ language, value, onChange }: { language: Language; value: string; onChange: (value: string) => void }) {
  const extensions = useMemo(() => {
    const languageExtension = language === "python" ? python() : language === "javascript" ? javascript() : language === "java" ? java() : cpp();
    return [languageExtension, EditorView.lineWrapping];
  }, [language]);

  return (
    <div className="code-editor-wrap">
      <CodeMirror value={value} height="410px" theme={oneDark} extensions={extensions} onChange={onChange}
        basicSetup={{ lineNumbers: true, foldGutter: true, highlightActiveLine: true, bracketMatching: true, autocompletion: true }} />
    </div>
  );
}
