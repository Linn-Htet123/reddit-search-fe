import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface AvatarListProps {
   selectedAvatar: number | string;
   avatars: { id: number; name: string; imageUrl: string }[]; // this structure may change later
   onChange?: (value: number) => void;
}
export const AvatarList = ({ selectedAvatar: selectedAvatarId, avatars, onChange }: AvatarListProps) => {
   const [selectedAvatar, setSelectedAvatar] = useState<number | string>(selectedAvatarId || avatars[0]?.id);

   const handleAvatarClick = (id: number) => {
      onChange?.(id);
      setSelectedAvatar(id);
   };
   return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
         {avatars.map((avt) => {
            const isSelected = selectedAvatar === avt.id;
            return (
               <button
                  key={avt.id}
                  className={cn(
                     'cursor-pointer transition-all duration-200 hover:scale-105',
                     'px-3 py-1 text-sm font-medium rounded-2xl',
                     'flex items-center justify-center',
                     'w-full h-[130px]',
                     isSelected
                        ? 'bg-primary-muted text-primary hover:bg-primary/20 ring-2 ring-primary'
                        : 'bg-transparent text-secondary-foreground/70 hover:bg-secondary/30 border border-border'
                  )}
                  onClick={() => handleAvatarClick(avt.id)}
               >
                  <Avatar className="w-20 h-20 sm:w-24 sm:h-24">
                     <AvatarImage src={avt.imageUrl} />
                     <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
               </button>
            );
         })}
      </div>
   );
};
