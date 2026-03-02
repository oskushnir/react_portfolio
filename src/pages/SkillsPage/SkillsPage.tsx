import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next'

export const SkillsPage = () => {
  const { t } = useTranslation('skills')

  const categories = t('categories', { returnObjects: true }) as Record<string, { title: string; items: string[] }>;
  const principles = t('principles.items', { returnObjects: true }) as string[];
  const learning = t('learning.items', { returnObjects: true }) as string[];

  const badgeColors = [
    "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-sm",
    "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300 text-sm",
    "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300 text-sm",
    "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 text-sm",
    "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 text-sm",
  ];

  const getColor = (index: number) => badgeColors[index % badgeColors.length];

  return (
    <main className="px-4 py-12 mx-auto max-w-7xl space-y-4">
      <div className="bg-card p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          {t("title")}
        </h1>

        <p className="mt-3 text-lg text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>

      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.keys(categories).map((key) => (
            <div key={key} className="bg-card p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">{categories[key].title}</h3>

              <ul className="space-y-1 text-sm text-foreground/90">
                {categories[key].items.map((it: string, idx) => (
                  <li key={it} className="flex items-center mb-2">
                    <Badge className={`${getColor(idx)}`}>
                      {it}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-lg">
          <h3 className="font-semibold mb-2">{t('experience.title')}</h3>
          <p className="text-sm text-foreground/90">{t('experience.text')}</p>
        </div>

        <div className="bg-card p-6 rounded-lg">
          <h3 className="font-semibold mb-2">{t('principles.title')}</h3>
          <ul className="text-sm text-foreground/90 space-y-1">
            {principles.map((p, idx) =>
              <li className='mb-2' key={p}>
                <Badge className={`${getColor(idx)} text-md`}>
                  {p}
                </Badge>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-card rounded-lg">
        <h3 className="font-semibold mb-2">{t('learning.title')}</h3>
        <div className="flex flex-wrap gap-2">
          {learning.map((learn, idx) => (
            <span key={learn} className={`${getColor(idx)} px-3 rounded-full text-sm`}>{learn}</span>
          ))}
        </div>
      </section>
    </main>
  )
}