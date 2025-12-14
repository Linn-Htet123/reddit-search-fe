import { Separator } from '../ui/separator';
import { ProfileExperience } from './ProfileExperience';

interface Experience {
   title: string;
   description: string;
   year: string;
}

interface ExperienceListProps {
   experiences: Experience[];
   title?: string;
}

export function ProfileExperienceList({ experiences, title = 'Experience' }: ExperienceListProps) {
   if (!experiences || experiences.length === 0) {
      return (
         <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
            <p className="text-muted-foreground">No experience added yet.</p>
         </div>
      );
   }

   return (
      <div className="space-y-4">
         <h2 className="text-2xl font-bold text-foreground">{title}</h2>
         <div className="space-y-4">
            {experiences.map((experience, index) => (
               <>
                  <ProfileExperience key={index} experience={experience} />
                  {experiences.length - 1 != index && <Separator className="my-2 bg-muted" />}
               </>
            ))}
         </div>
      </div>
   );
}
