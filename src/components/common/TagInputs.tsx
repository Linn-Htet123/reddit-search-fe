import React, { useState, useEffect } from 'react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface CategorizedTags {
   [category: string]: string[];
}

interface TagInputsProps {
   tags: CategorizedTags;
   selectedTags: string[];
   onChange?: (selectedTags: string[]) => void;
}

export const TagInputs: React.FC<TagInputsProps> = ({ selectedTags, tags, onChange }) => {
   const t = useTranslations();
   const [selectedItems, setSelectedItems] = useState<string[]>(selectedTags);

   const toggleTag = (tag: string) => {
      setSelectedItems((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
   };

   const clearAll = () => {
      setSelectedItems([]);
   };

   useEffect(() => {
      if (onChange) onChange(selectedItems);
   }, [selectedItems]);

   return (
      <div className="h-full">
         <div className="flex justify-end items-center mb-4 px-4 z-10">
            <button
               {...(selectedItems.length === 0 ? {} : { onClick: clearAll })}
               className={cn('text-sm text-primary ', selectedItems.length === 0 ? 'opacity-0' : 'cursor-pointer')}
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
                        const isSelected = selectedItems.includes(tag);
                        return (
                           <Badge
                              key={tag}
                              variant={isSelected ? 'default' : 'secondary'}
                              className={cn(
                                 'cursor-pointer transition-all duration-200 hover:scale-105',
                                 'px-3 py-1 mb-1 text-sm font-medium rounded-full',
                                 isSelected
                                    ? 'bg-primary-muted text-primary hover:bg-primary/20 ring-1 ring-primary'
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
