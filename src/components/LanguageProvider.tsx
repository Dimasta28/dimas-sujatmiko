"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import id from "../locales/id.json";
import en from "../locales/en.json";
import zh from "../locales/zh.json";
import ja from "../locales/ja.json";
import hi from "../locales/hi.json";

type LocaleData = typeof id;
type Language = "id" | "en" | "zh" | "ja" | "hi";

const translations: Record<Language, LocaleData> = { id, en, zh, ja, hi };

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguage] = useState<Language>("ja");

    // Load saved preference
    useEffect(() => {
        const saved = localStorage.getItem("portfolio-language") as Language;
        if (saved && translations[saved]) {
            setLanguage(saved);
        }
    }, []);

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem("portfolio-language", lang);
    };

    const t = (key: string) => {
        const keys = key.split(".");
        let value: any = translations[language];
        for (const k of keys) {
            if (!value || value[k] === undefined) return key;
            value = value[k];
        }
        return value;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
};
