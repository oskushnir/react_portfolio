import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { DEFAULT_LANG, SUPPORTED_LANGS, type Lang } from "@/i18n/languages";

export function SyncLanguageFromRoute() {
  const { lng } = useParams();
  const { i18n } = useTranslation();

  const isValidLang = SUPPORTED_LANGS.includes(lng as Lang);

  useEffect(() => {
    if (isValidLang && i18n.resolvedLanguage !== lng) {
      i18n.changeLanguage(lng);
      document.documentElement.lang = lng!;
    }
  }, [lng, i18n, isValidLang]);

  if (!isValidLang) {
    return <Navigate to={`/${DEFAULT_LANG}`} replace />;
  }

  return null;
}