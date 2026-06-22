"use client";

import { useState } from "react";
import Summarizer from "@/components/Summarizer";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [theme, setTheme] = useState(false);

  return (
    <div className={theme ? "dark" : ""}>
      <div className="bg-white dark:bg-zinc-900 min-h-screen transition-colors">

        <ThemeToggle
          theme={theme}
          setTheme={setTheme}
        />

        <Summarizer />

      </div>
    </div>
  );
}