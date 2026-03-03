"use client";

import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

const languages = [
    { code: "id", label: "ID" },
    { code: "en", label: "US" },
    { code: "zh", label: "ZH" },
    { code: "ja", label: "JA" },
    { code: "hi", label: "HI" },
] as const;

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center gap-2">
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={cn(
                        "text-xs font-medium px-2 py-1 rounded-md transition-all",
                        language === lang.code
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                >
                    {lang.label}
                </button>
            ))}
        </div>
    );
}
