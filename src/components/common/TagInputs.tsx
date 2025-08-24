import React, { useState, useEffect } from 'react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface CategorizedTags {
   [category: string]: string[];
}

interface TagInputsProps {
   tags: CategorizedTags;
   onChange?: (selectedTags: string[]) => void;
}

export const TagInputs: React.FC<TagInputsProps> = ({ tags, onChange }) => {
   const t = useTranslations();
   const [selectedTags, setSelectedTags] = useState<string[]>([]);

   const toggleTag = (tag: string) => {
      setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
   };

   const clearAll = () => {
      setSelectedTags([]);
   };

   useEffect(() => {
      if (onChange) onChange(selectedTags);
   }, [selectedTags, onChange]);

   return (
      <div className="h-full">
         <div className="flex justify-end items-center mb-4 px-4 z-10">
            <button
               {...(selectedTags.length === 0 ? {} : { onClick: clearAll })}
               className={cn('text-sm text-primary ', selectedTags.length === 0 ? 'opacity-0' : 'cursor-pointer')}
            >
               {t('clear-all')}
            </button>
         </div>

         <div className="flex flex-col gap-6">
            {Object.entries(tags).map(([category, tagList]) => (
               <div key={category}>
                  <h3 className="text-md font-semibold mb-2">{category}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                     {tagList.map((tag) => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                           <Badge
                              key={tag}
                              variant={isSelected ? 'default' : 'secondary'}
                              className={cn(
                                 'cursor-pointer transition-all duration-200 hover:scale-105',
                                 'px-3 py-1 mb-1 text-sm font-medium rounded-full',
                                 isSelected
                                    ? 'bg-primary-muted text-primary hover:bg-primary/20 ring-2 ring-primary/20'
                                    : 'bg-secondary text-secondary-foreground/70 hover:bg-secondary/80 border border-border'
                              )}
                              onClick={() => toggleTag(tag)}
                           >
                              {tag}
                           </Badge>
                        );
                     })}
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
};
