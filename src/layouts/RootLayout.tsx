import { Outlet } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { SyncLanguageFromRoute } from "./SyncLanguageFromRoute";

export function RootLayout() {
  return (
    <main className="bg-background text-foreground mx-auto min-h-screen">
      <Navigation />

      <div className="max-w-7xl mx-auto">
        <SyncLanguageFromRoute />

        <Outlet />
      </div>
    </main>
  );
}
