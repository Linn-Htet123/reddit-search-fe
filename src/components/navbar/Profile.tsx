import React from 'react';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { LogOut, Settings, User, UserCircle } from 'lucide-react';
import SwitchWithThemeAnimation from '../ui/switch-07';
import useUserStore from '@/stores/zustand/user.store';
import { useLogout } from '@/hooks/auth/useLogout';

const Profile = () => {
   const { user } = useUserStore();
   const { logout } = useLogout();
   return (
      <DropdownMenu>
         <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
               <Avatar className="h-9 w-9">
                  <AvatarImage src="/path-to-user-avatar.png" alt="User Avatar" />
                  <AvatarFallback>
                     <User />
                  </AvatarFallback>
               </Avatar>
            </Button>
         </DropdownMenuTrigger>
         <DropdownMenuContent className="w-60 mt-3" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
               <div className="flex space-x-2 items-center">
                  <Avatar>
                     <AvatarImage src="https://github.com/shadcn.png" />
                     <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-1">
                     <p className="text-sm font-medium leading-none">{user?.username}</p>
                     <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                  </div>
               </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
               <div className="flex items-center gap-3">
                  <UserCircle />
                  <p>Profile</p>
               </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
               <div className="flex items-center gap-3">
                  <Settings />
                  <p>Setting</p>
               </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
               <div className="flex items-center justify-between w-full">
                  Dark Mode
                  <SwitchWithThemeAnimation />
               </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
               className="cursor-pointer"
               onClick={() => {
                  logout();
               }}
            >
               <div className="flex text-destructive items-center gap-3 cursor-pointer">
                  <LogOut color="red" />
                  <p>Logout</p>
               </div>
            </DropdownMenuItem>
         </DropdownMenuContent>
      </DropdownMenu>
   );
};

export default Profile;
