import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useTranslation } from "react-i18next";

export type ProjectCardProps = {
  title: string;
  description?: string;
  href?: string;
  tags?: string[];
  image?: string;
  getColor: (idx: number) => void; 
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  href,
  tags = [],
  image,
  getColor,
}) => {
  const { t } = useTranslation("common");

  return (
    <Card className="group relative flex flex-col p-0 pb-6 overflow-hidden shadow-md hover:shadow-lg transition-shadow rounded-xl">
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-60 object-cover p-2 mt-2 rounded-xl"
        />
      )}

      <CardHeader className="flex-1 flex flex-col gap-3">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>

        {description && (
          <CardDescription className="text-sm text-foreground/80 flex-1">
            {description}
          </CardDescription>
        )}

        {tags.length > 0 && (
          <CardAction className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <Badge className={`${getColor(idx)}`} key={tag}>
                {tag}
              </Badge>
            ))}
          </CardAction>
        )}
      </CardHeader>

      <CardFooter>
        {href && (
          <a href={href} target="_blank" rel="noreferrer">
            <Button variant="outline">
              {t("buttons.project")}
            </Button>
          </a>
        )}
      </CardFooter>
    </Card>
  );
};