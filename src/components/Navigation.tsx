import { NavigationLink } from "./NavigationLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navItems } from "@/utils/navItems";
import { BurgerMenu } from "./BurgerMenu";
import { Button } from "./ui/button";

export const Navigation = () => {
  const isMobile = window.innerWidth < 768;

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between py-6 px-4">

        {isMobile ? (
          <Button variant="outline">
            <BurgerMenu />
          </Button>
        ) : (
          <ul className="flex flex-wrap items-center gap-2 sm:gap-4">
            {navItems.map((navItem) => (
              <li key={navItem.to}>
                <NavigationLink navItem={navItem} />
              </li>
            ))}
          </ul>
        )}

        <LanguageSwitcher />
      </div>
    </nav>
  );
};