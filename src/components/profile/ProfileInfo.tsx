'use client';

import React from 'react';
import { Badge } from '../ui/badge';
import { BadgeCheckIcon } from 'lucide-react';

interface ProfileInfoProps {
   bio: string;
   wordLimit?: number;
}

const ProfileInfo = ({ bio, wordLimit = 25 }: ProfileInfoProps) => {
   const words = bio.trim().split(/\s+/);
   const displayedBio = words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : bio;

   return (
      <div className="flex flex-col min-w-[90px] max-w-[400px] gap-2 ms-5">
         <div className="flex gap-2">
            <Badge variant="outline">Pro</Badge>
            <Badge variant="default">
               <BadgeCheckIcon />
               Verified
            </Badge>
         </div>
         <p className="text-sm text-muted-foreground w-full break-words">{displayedBio}</p>
      </div>
   );
};

export default ProfileInfo;
