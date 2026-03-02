import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ProjectsItems, ProjectStatus } from "@/types/Project";

export const ProjectsPage = () => {
  const { t } = useTranslation("projects");
  const { t: commonT } = useTranslation("common");
  const { lng } = useParams();

  const highlights = t("highlights.items", { returnObjects: true }) as string[];
  const items = commonT("projects", { returnObjects: true }) as ProjectsItems;

  const projects =
    Object.entries(items).map(([id, p]) => ({
      id,
      ...p,
    }));

  const badgeColors = [
    "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-sm",
    "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300 text-sm",
    "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300 text-sm",
    "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 text-sm",
    "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 text-sm",
  ];

  const getColor = (index: number) => badgeColors[index % badgeColors.length];

  const [activeTag, setActiveTag] = useState<string>("all");

  const allTags = useMemo(() => {
    const set = new Set<string>();

    projects.forEach((p) => p.tags.forEach((tag) => set.add(tag)));

    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeTag === "all") {
      return projects;
    }

    return projects.filter((p) => p.tags.includes(activeTag));
  }, [projects, activeTag]);

  const statusLabel = (status: ProjectStatus) =>
    status === "completed" ? t("labels.completed") : t("labels.inProgress");

  return (
    <section className="px-4 py-10 mx-auto max-w-7xl">
      <div className="bg-card p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          {t("title")}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>
        <p className="mt-5 text-base text-foreground/90">{t("intro")}</p>
      </div>

      <div className="mt-8 bg-card p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold">{t("highlights.title")}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-foreground/90">
          {highlights.map((h) => (
            <li key={h} className="flex gap-2 items-center">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-xl font-bold">{t("filters.title")}</h2>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeTag === "all" ? "default" : "outline"}
              onClick={() => setActiveTag("all")}
            >
              {t("filters.all")}
            </Button>

            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={activeTag === tag ? "default" : "outline"}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((p) => (
          <Card
            key={p.id}
            className="p-6 gap-2 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between gap-4 relative">
              <div>
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover rounded-xl"
                />

                <div>
                  <h3 className="text-lg mt-4 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </div>

              <Badge
                variant={p.status === 'completed' ? 'default' : 'destructive'}
                className={`whitespace-nowrap absolute top-3 right-3 ${p.status === 'completed'
                  ? 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300'
                  : ''}`}
              >
                {t("labels.status")}: {statusLabel(p.status)}
              </Badge>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((tag, idx) => (
                <Badge key={tag} className={`${getColor(idx)}`} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mt-5">
              <p className="text-sm font-semibold">{t("labels.features")}</p>
              <ul className="mt-2 space-y-1 text-sm text-foreground/90">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-primary/70" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {p.href && (
                <a href={p.href} target="_blank" rel="noreferrer">
                  <Button variant="outline">
                    {commonT("buttons.project")}
                  </Button>
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10 bg-card p-8 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t("cta.title")}</h2>
          <p className="mt-2 text-muted-foreground">{t("cta.subtitle")}</p>
        </div>

        <Link to={`/${lng}/contacts`}>
          <Button size="lg">
            {commonT("buttons.contact")}
          </Button>
        </Link>
      </div>
    </section>
  );
};