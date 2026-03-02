import { Switch } from "@/components/ui/switch"
import US from 'country-flag-icons/react/3x2/US'
import UA from 'country-flag-icons/react/3x2/UA';
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate, useParams } from "react-router";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const { lng } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const currentlanguage = lng || i18n.resolvedLanguage || 'en';

  const isUkrainian = currentlanguage === 'uk';

  const handleChangeLanguage = (checked: boolean) => {
    const nextLang = checked ? 'uk' : 'en';

    const segments = location.pathname.split('/');

    segments[1] = nextLang;

    navigate(segments.join('/') || `/${nextLang}`)

    i18n.changeLanguage(nextLang)
  }

  return (
    <div className="flex items-center gap-3">
      <US className="w-6 h-4" />

      <Switch
        id="language"
        checked={isUkrainian}
        onCheckedChange={handleChangeLanguage}
      />

      <UA className="w-6 h-4" />
    </div>
  )
}
