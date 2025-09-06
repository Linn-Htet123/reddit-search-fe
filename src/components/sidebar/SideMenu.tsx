'use client';

import { ChevronRight } from 'lucide-react';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
   SidebarGroup,
   SidebarGroupLabel,
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
   SidebarMenuSub,
   SidebarMenuSubButton,
   SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { SideMenuProps } from '../interface';
import Link from 'next/link';

export default function SideMenu({ groupLabel, items }: SideMenuProps) {
   return (
      <SidebarGroup>
         {groupLabel && <SidebarGroupLabel>{groupLabel}</SidebarGroupLabel>}
         <SidebarMenu>
            {items.map((item) =>
               !item.subItems ? (
                  <SidebarMenuItem key={item.title}>
                     <SidebarMenuButton tooltip={item.title} asChild>
                        <Link href={item.url}>
                           {item.icon && <item.icon />}
                           <span>{item.title}</span>
                        </Link>
                     </SidebarMenuButton>
                  </SidebarMenuItem>
               ) : (
                  <Collapsible key={item.title} asChild defaultOpen={item.isActive} className="group/collapsible">
                     <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                           <SidebarMenuButton tooltip={item.title}>
                              {item.icon && <item.icon />}
                              <span>{item.title}</span>
                              <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                           </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                           <SidebarMenuSub>
                              {item.subItems?.map((subItem) => (
                                 <SidebarMenuSubItem key={subItem.title}>
                                    <SidebarMenuSubButton asChild>
                                       <Link href={subItem.url}>
                                          {subItem.icon && <subItem.icon />}
                                          <span>{subItem.title}</span>
                                       </Link>
                                    </SidebarMenuSubButton>
                                 </SidebarMenuSubItem>
                              ))}
                           </SidebarMenuSub>
                        </CollapsibleContent>
                     </SidebarMenuItem>
                  </Collapsible>
               )
            )}
         </SidebarMenu>
      </SidebarGroup>
   );
}
