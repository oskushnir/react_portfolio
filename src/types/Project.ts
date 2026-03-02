export type ProjectTag = {
  name: string;
  className: string;
};

export type Project = {
  title: string;
  description: string;
  href: string;
  tags: ProjectTag[];
  image: string;
};

export type ProjectStatus = "completed" | "inProgress";

type ProjectItem = {
  title: string;
  description: string;
  status: ProjectStatus;
  image: string;
  href: string;
  tags: string[];
  features: string[];
};

export type ProjectsItems = Record<string, ProjectItem>;