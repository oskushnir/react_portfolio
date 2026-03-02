import { Navigate, createBrowserRouter } from "react-router-dom";
import { DEFAULT_LANG } from "@/i18n/languages";
import { HomePage } from "@/pages/HomePage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { SkillsPage } from "@/pages/SkillsPage";
import { ContactsPage } from "@/pages/ContactsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { RootLayout } from "@/layouts/RootLayout";

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/${DEFAULT_LANG}`} replace /> },

  {
    path: '/:lng',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "skills", element: <SkillsPage /> },
      { path: "contacts", element: <ContactsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ]
  },

  { path: "*", element: <Navigate to={`/${DEFAULT_LANG}`} replace /> },
]);
