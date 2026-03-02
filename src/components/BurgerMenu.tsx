import { navItems } from "@/utils/navItems"
import { LanguageSwitcher } from "./LanguageSwitcher"
import { NavigationLink } from "./NavigationLink"
import { Button } from "./ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTrigger } from "./ui/drawer"
import { CircleX, DownloadIcon, MenuIcon } from 'lucide-react'
import { CV } from "@/utils/contactsInfo"
import { useTranslation } from "react-i18next"

export const BurgerMenu = () => {
  const { t } = useTranslation("common")

  return (
    <Drawer direction="left">
      <DrawerTrigger>
        <MenuIcon />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="flex items-end-safe">
          <DrawerClose>
            <Button variant="outline">
              <CircleX />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        <ul className="flex flex-col flex-wrap items-center gap-6 mt-20">
          {navItems.map((navItem) => (
            <li key={navItem.to}>
              <NavigationLink navItem={navItem} />
            </li>
          ))}
        </ul>

        <DrawerFooter className="flex items-center gap-8 mb-8">
          <a href={CV} download>
            <Button variant="link" className='text-md'>
              {t("buttons.downloadCV")} <DownloadIcon />
            </Button>
          </a>

          <LanguageSwitcher />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}