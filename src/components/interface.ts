import { type LucideIcon } from 'lucide-react';

export interface SideMenuItem {
   title: string;
   url: string;
   icon?: LucideIcon;
   isActive?: boolean;
   subItems?: SideMenuItem[];
}

export interface SideMenuProps {
   groupLabel?: string;
   items: SideMenuItem[];
}
