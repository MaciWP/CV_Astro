/**
 * Languages data for CV with multilingual support
 * File: src/data/languages.ts
 */

import { normalizeLang, type Localized } from '../i18n';

// Base languages data with translations
const languagesData = [
    {
        language: {
            en: "Spanish",
            es: "Español",
            fr: "Espagnol",
            de: "Spanisch"
        },
        level: {
            en: "Native",
            es: "Nativo",
            fr: "Langue Maternelle",
            de: "Muttersprache"
        },
        badge: "NATIVE",
        percent: 100
    },
    {
        language: {
            en: "Catalan",
            es: "Catalán",
            fr: "Catalan",
            de: "Katalanisch"
        },
        level: {
            en: "Native",
            es: "Nativo",
            fr: "Langue Maternelle",
            de: "Muttersprache"
        },
        badge: "NATIVE",
        percent: 100
    },
    {
        language: {
            en: "English",
            es: "Inglés",
            fr: "Anglais",
            de: "Englisch"
        },
        level: {
            en: "Professional Working Proficiency",
            es: "Competencia Profesional",
            fr: "Compétence Professionnelle",
            de: "Berufliche Kompetenz"
        },
        badge: "B1-B2",
        percent: 75
    },
    {
        language: {
            en: "German",
            es: "Alemán",
            fr: "Allemand",
            de: "Deutsch"
        },
        level: {
            en: "Learning",
            es: "Aprendiendo",
            fr: "En apprentissage",
            de: "Lernend"
        },
        badge: "A1",
        percent: 20
    }
] satisfies { language: Localized; level: Localized; badge: string; percent: number }[];

/**
 * Get languages data in the specified language
 * @param lang - Language code (en, es, fr, de)
 * @returns Languages with texts in the specified language
 */
export const getLanguages = (lang?: string) => {
    const language = normalizeLang(lang);

    // Transform data structure to use the specified language
    return languagesData.map(l => ({
        language: l.language[language],
        level: l.level[language],
        badge: l.badge,
        percent: l.percent
    }));
};
