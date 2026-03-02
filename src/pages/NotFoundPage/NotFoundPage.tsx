import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export const NotFoundPage = () => {
  const { t } = useTranslation("notFound");
  const { t: commonT } = useTranslation("common");

  return (
    <div className="flex flex-col px-4 py-10 mx-auto my-50 max-w-7xl items-center justify-center text-center">
      <div className="max-w-md">
        <h1 className="text-6xl font-bold mb-4 text-primary">{t("404")}</h1>
        <h2 className="text-3xl font-semibold mb-4">{t("title")}</h2>
        <p className="text-lg text-muted-foreground mb-8">
          {t("description")}
        </p>
        <Link 
          to="/" 
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          {commonT("buttons.backHome")}
        </Link>
      </div>
    </div>
  )
}