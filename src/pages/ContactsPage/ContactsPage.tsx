import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CV, Email, Github, LinkedIn, Phone } from "@/utils/contactsInfo";
import { useForm } from '@formspree/react';
import { DownloadIcon } from "lucide-react";

export const ContactsPage = () => {
  const { t } = useTranslation("contacts");
  const { t: commonT } = useTranslation("common");
  const { lng } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, handleSubmit] = useForm("mzdawzqe");

  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setShowError(false);
    setShowSuccess(false);

    await handleSubmit(e);

    const hasErrors =
      Boolean(state.errors?.getFormErrors?.()) ||
      (state.errors?.getAllFieldErrors?.()?.length ?? 0) > 0;

    if (hasErrors) {
      setShowError(true);

      window.setTimeout(() => setShowError(false), 2500);

      return;
    }

    setName("");
    setEmail("");
    setMessage("");

    setShowSuccess(true);

    window.setTimeout(() => setShowSuccess(false), 2500);
  };

  return (
    <section className="px-4 py-10 mx-auto max-w-7xl">
      <div className="bg-card p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          {t("title")}
        </h1>

        <p className="mt-3 text-lg text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card className="p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold">{t("info.title")}</h2>

          <div className="mt-5 space-y-4 text-foreground/90">
            <div>
              <p className="text-sm text-muted-foreground">
                {t("info.locationLabel")}
              </p>

              <p className="font-medium">
                {t("info.location")}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                {t("info.emailLabel")}
              </p>

              <a
                className="font-medium text-primary hover:underline"
                href={`mailto:${Email}`}
              >
                {Email}
              </a>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                {t("info.phoneLabel")}
              </p>
              <a
                className="font-medium text-primary hover:underline"
                href={`tel:${Phone}`}
              >
                {Phone}
              </a>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                {t("info.availabilityLabel")}
              </p>

              <Badge className="mt-2 text-sm">
                {t("info.availability")}
              </Badge>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">{t("social.title")}</h3>

            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={Github}
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="outline">{t("social.github")}</Button>
              </a>

              <a
                href={LinkedIn}
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="outline">{t("social.linkedin")}</Button>
              </a>

              <a href={CV} download>
                <Button variant="link">
                  {commonT("buttons.downloadCV")} <DownloadIcon />
                </Button>
              </a>
            </div>
          </div>
        </Card>

        <Card className="p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold">{t("form.title")}</h2>

          <form className="mt-5 space-y-4" onSubmit={onSubmit}>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("form.name")}
              name="name"
              required
            />

            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("form.email")}
              type="email"
              name="email"
              required
            />

            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t("form.message")}
              rows={6}
              name="message"
              required
            />

            <Button type="submit" disabled={state.submitting} className="w-full">
              {state.submitting ? t("form.sending") : t("form.send")}
            </Button>

            <p
              className={`text-sm text-green-600 transition-opacity duration-500 ${showSuccess ? "opacity-100" : "opacity-0"}`}
            >
              {t("form.success")}
            </p>

            <p
              className={`text-sm text-red-600 transition-opacity duration-500 ${showError ? "opacity-100" : "opacity-0"}`}
            >
              {t("form.error")}
            </p>
          </form>
        </Card>
      </div>

      <div className="mt-6 bg-card p-8 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t("cta.title")}</h2>
        </div>

        <Link to={`/${lng}/projects`}>
          <Button size="lg">
            {commonT("buttons.projects")}
          </Button>
        </Link>
      </div>
    </section>
  );
};