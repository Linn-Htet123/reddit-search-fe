'use client';

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from '@/components/ui/sidebar';
import { BookOpen, Bot, Settings2, SquareTerminal } from 'lucide-react';
import SideSubMenu from './SideMenu';
import { SideMenuItem } from '../interface';

const menus: SideMenuItem[] = [
   {
      title: 'Playground',
      url: '#',
      icon: SquareTerminal,
      isActive: true,
   },
   {
      title: 'Models',
      url: '#',
      icon: Bot,
      subItems: [
         {
            title: 'Genesis',
            url: '#',
         },
         {
            title: 'Explorer',
            url: '#',
         },
         {
            title: 'Quantum',
            url: '#',
         },
      ],
   },
   {
      title: 'Documentation',
      url: '#',
      icon: BookOpen,
      subItems: [
         {
            title: 'Introduction',
            url: '#',
         },
         {
            title: 'Get Started',
            url: '#',
         },
         {
            title: 'Tutorials',
            url: '#',
         },
         {
            title: 'Changelog',
            url: '#',
         },
      ],
   },
   {
      title: 'Settings',
      url: '#',
      icon: Settings2,
      subItems: [
         {
            title: 'General',
            url: '#',
         },
         {
            title: 'Team',
            url: '#',
         },
         {
            title: 'Billing',
            url: '#',
         },
         {
            title: 'Limits',
            url: '#',
         },
      ],
   },
];

export default function AppSidebar({ className, children }: { className?: string; children?: React.ReactNode }) {
   return (
      <Sidebar
         className={`top-(--header-height) h-[calc(100svh-var(--header-height))]! ${className}`}
         collapsible="icon"
      >
         <SidebarHeader className="py-3" />
         <SidebarContent className="sidebar-scrollbar-hide">
            <SideSubMenu items={menus} groupLabel="Platform" />
         </SidebarContent>
         <SidebarFooter />
         {children}
      </Sidebar>
   );
}
