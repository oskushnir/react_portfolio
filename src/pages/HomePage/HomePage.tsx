import { ProjectCard } from '@/components/ProjectCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ProjectsItems } from '@/types/Project'
import { CV } from '@/utils/contactsInfo'
import { skills } from '@/utils/skills'
import { DownloadIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'

export const HomePage = () => {
  const { t } = useTranslation('home');
  const { t: commonT } = useTranslation('common');
  const { lng } = useParams();

  const items = commonT("projects", { returnObjects: true }) as ProjectsItems

  const projects =
    Object.entries(items).map(([id, p]) => {
      return ({
        id,
        ...p
      })
    });

  const badgeColors = [
    "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-sm",
    "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300 text-sm",
    "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300 text-sm",
    "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 text-sm",
    "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 text-sm",
  ];

  const getColor = (index: number) => badgeColors[index % badgeColors.length];

  const base = `/${lng || 'en'}`;

  return (
    <main className="space-y-20">
      <section className="px-4 py-16 mx-auto">
        <div className="bg-card p-8 rounded-2xl shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                {t('hero.title')}
              </h1>

              <p className="mt-4 text-lg text-muted-foreground">
                {t('hero.subtitle')}
              </p>

              <p className="mt-6 text-base text-foreground/90">
                {t('hero.about')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={`${base}/projects`}
                >
                  <Button className='p-6 text-md'>
                    {commonT('buttons.projects')}
                  </Button>
                </Link>

                <Link
                  to={`${base}/contacts`}
                >
                  <Button variant="outline" className='p-6 text-md'>
                    {commonT('buttons.contact')}
                  </Button>
                </Link>

                <a href={CV} download>
                  <Button variant="link" className='text-md'>
                    {commonT("buttons.downloadCV")} <DownloadIcon />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl font-bold">{t('stats.experience')}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{t('stats.projects')}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{t('stats.codewars')}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{t('stats.focus')}</p>
          </div>
        </div>
      </section>

      <section className="px-4 mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold mb-8 text-center">{t('technologies.title')}</h2>

        <div className="flex flex-wrap gap-6 justify-center">
          {skills.map((skill) => (
            <Badge
              key={skill.name}
              className={`${skill.className} text-xl`}
            >
              {skill.name}
            </Badge>
          ))}
        </div>
      </section>

      <section className="px-4 mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold mb-8">{t('whatIDo.title')}</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2">
            <h3 className="font-semibold">{t('whatIDo.ui.title')}</h3>
            <p className="text-sm text-foreground/80">{t('whatIDo.ui.desc')}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">{t('whatIDo.react.title')}</h3>
            <p className="text-sm text-foreground/80">{t('whatIDo.react.desc')}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">{t('whatIDo.api.title')}</h3>
            <p className="text-sm text-foreground/80">{t('whatIDo.api.desc')}</p>
          </div>
        </div>
      </section>

      <section className="px-4 mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold mb-2">{t('featured.title')}</h2>
        <p className="text-muted-foreground mb-6">{t('featured.subtitle')}</p>

        <div className='flex flex-col gap-6'>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4'>
            {projects.map(project => (
              <ProjectCard
                title={project.title}
                description={commonT(`${project.description}`)}
                image={project.image}
                href={project.href}
                tags={project.tags}
                getColor={getColor}
              />
            ))}
          </div>

          <Link
            to={`${base}/projects`}
            className="font-medium text-center"
          >
            <Button className='w-1/2'>
              {commonT('buttons.projects')}
            </Button>
          </Link>
        </div>
      </section>

      <section className="px-4 py-12 bg-accent/10">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl font-semibold mb-2">{t('ctaBlock.title')}</h2>
          <p className="text-muted-foreground mb-4">{t('ctaBlock.subtitle')}</p>
          <Link
            to={`${base}/contacts`}
            className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold shadow-sm hover:opacity-95 transition"
          >
            {commonT('buttons.getInTouch')}
          </Link>
        </div>
      </section>
    </main>
  )
}
