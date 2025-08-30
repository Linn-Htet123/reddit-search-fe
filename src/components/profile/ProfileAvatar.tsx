'use client';

import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { AvatarFallback } from '@radix-ui/react-avatar';
import { Button } from '@/components/ui/button';
import { Camera } from 'lucide-react';
import React from 'react';

interface ProfileAvatarProps {
   name: string;
   imageUrl?: string;
   role: string;
   initials: string;
}

const ProfileAvatar = ({ name, imageUrl, initials, role }: ProfileAvatarProps) => {
   return (
      <div className="relative flex flex-col">
         <div className="absolute bottom-13">
            <Avatar className="h-32 w-32 shadow-lg border-4 border-white">
               <AvatarImage src={imageUrl} alt={name} />
               <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
            </Avatar>
            <Button
               size="icon"
               variant="ghost"
               className="bg-card text-muted-foreground absolute right-1 bottom-1 h-8 w-8 rounded-full shadow-sm"
            >
               <Camera />
            </Button>
         </div>
         <h2 className="text-lg font-semibold text-center pt-20 flex items-start gap-3">{name}</h2>
         <p className="text-sm text-center text-muted-foreground">{role}</p>
      </div>
   );
};

export default ProfileAvatar;
