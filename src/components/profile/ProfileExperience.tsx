import React from 'react';

interface Experience {
   title: string;
   description: string;
   year: string;
}

interface ExperienceCardProps {
   experience: Experience;
}

export const ProfileExperience = ({ experience }: ExperienceCardProps) => {
   return (
      <div>
         <div className="mb-4 bg-transparent border-0">
            <div className="p-6">
               <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex-1">
                     <h3 className="font-semibold text-lg text-foreground mb-2">{experience.title}</h3>
                     <p className="text-muted-foreground leading-relaxed">{experience.description}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};
