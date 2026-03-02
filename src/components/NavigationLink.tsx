import type { NavItemsType } from "@/utils/navItems"
import { NavLink, useParams } from "react-router"
import classNames from 'classnames';
import { useTranslation } from "react-i18next";

type Props = {
  navItem: NavItemsType;
}

const getActiveLink = (isActive: { isActive: boolean }) =>
  classNames(
    'px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:bg-accent hover:text-accent-foreground',
    {
      'bg-primary text-primary-foreground shadow-md': isActive.isActive,
      'text-foreground hover:bg-secondary': !isActive.isActive,
    }
  );

export const NavigationLink: React.FC<Props> = ({ navItem }) => {
  const { lng } = useParams();
  const { t } = useTranslation();

  const path =
    navItem.to === '/'
      ? `/${lng}`
      : `/${lng}/${navItem.to}`;

  return (
    <NavLink className={getActiveLink} to={path} end={navItem.to === '/'}>
      {t(`nav.${navItem.name}`)}
    </NavLink>
  )
}