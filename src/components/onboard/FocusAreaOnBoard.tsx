import { useTranslations } from 'next-intl';
import { TagInputs } from '../common/TagInputs';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { useOnBoardStore } from '@/stores/zustand/onboard.store';

const FocusAreaOnBoard = () => {
   const t = useTranslations();
   const { backStep, nextStep, setFocusAreas, focusAreas } = useOnBoardStore();

   // this will be replaced by API data in the future
   const INTERESTS = {
      // --- MVP Focus: Grade 10 Matriculation Exam (In English) ---
      'Matriculation Exam (Grade 10)': [
         'Myanmar',
         'English',
         'Mathematics',
         'Physics',
         'Chemistry',
         'Biology',
         'History',
         'Geography',
         'Economics',
      ],

      // --- MVP Focus: Grade 10 Matriculation Exam (In Burmese) ---
      'တက္ကသိုလ်ဝင်တန်း (ဆယ်တန်း)': [
         'မြန်မာစာ',
         'အင်္ဂလိပ်စာ',
         'သင်္ချာ',
         'ရူပဗေဒ',
         'ဓာတုဗေဒ',
         'ဇီဝဗေဒ',
         'သမိုင်း',
         'ပထဝီဝင်',
         'ဘောဂဗေဒ',
      ],

      // --- Broader University & Higher Education Categories ---
      'Science & Technology': [
         'Computer Science',
         'Information Technology',
         'Physics',
         'Chemistry',
         'Biology',
         'Environmental Science',
         'Geology',
         'Mathematics & Statistics',
         'Biotechnology',
         'Food Science',
      ],
      Engineering: [
         'Civil Engineering',
         'Mechanical Engineering',
         'Electrical Engineering',
         'Electronic Engineering',
         'Chemical Engineering',
         'Mechatronics',
         'Aerospace Engineering',
         'Petroleum Engineering',
         'Mining Engineering',
      ],
      'Health & Medical Sciences': [
         'Medicine',
         'Nursing',
         'Pharmacy',
         'Dentistry',
         'Public Health',
         'Medical Technology',
         'Physiotherapy',
         'Veterinary Science',
      ],
      'Business & Economics': [
         'Economics',
         'Accounting',
         'Marketing',
         'Finance & Banking',
         'Business Administration',
         'Human Resource Management',
         'Tourism & Hospitality',
         'Supply Chain Management',
      ],
      'Arts & Humanities': [
         'Literature',
         'History',
         'Languages',
         'Philosophy',
         'Archaeology',
         'Religious Studies',
         'Anthropology',
         'Geography',
      ],
      'Social Sciences & Law': [
         'Law',
         'Political Science',
         'Psychology',
         'Sociology',
         'International Relations',
         'Journalism & Mass Communication',
         'Library and Information Studies',
      ],

      // --- Professional & Skill-Based Categories ---
      'Digital Skills & IT': [
         'Web Development',
         'Mobile App Development',
         'Data Science & Analytics',
         'Cybersecurity',
         'Digital Marketing',
         'UI/UX Design',
         'Network Administration',
         'Cloud Computing (AWS/Azure)',
      ],
      'Creative & Design': [
         'Graphic Design',
         'Video Editing & Production',
         '3D Modeling & Animation',
         'Photography',
         'Fashion Design',
         'Architecture',
         'Interior Design',
      ],
      'Language Learning': [
         'English (General)',
         'English (IELTS/TOEFL)',
         'Chinese (Mandarin)',
         'Japanese',
         'Korean',
         'Thai',
         'French',
         'German',
      ],

      // --- General Knowledge & Hobbies ---
      'General Knowledge': [
         'Current Affairs',
         'World History',
         'General Science',
         'Technology Trends',
         'Personal Finance',
      ],
   };

   const handleSelectionChange = (selected: string[]) => {
      setFocusAreas(selected);
   };
   const handleClickBack = () => {
      backStep();
   };
   const handleClickNext = () => {
      nextStep();
   };

   return (
      <div>
         <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('learrning-interests')}</h1>
         <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">
            {t('learning-interests-description')}
         </p>

         <div>
            {/* <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('interests')}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t('interests-description')}</p> */}

            <div className="px-3 h-90 overflow-y-scroll">
               <TagInputs tags={INTERESTS} selectedTags={focusAreas} onChange={handleSelectionChange} />
            </div>

            <div className="flex justify-end gap-2 mt-8">
               <Button variant="outline" onClick={handleClickBack}>
                  Back
               </Button>

               <TooltipProvider>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <span className={focusAreas.length === 0 ? 'cursor-not-allowed' : ''}>
                           <Button
                              onClick={handleClickNext}
                              type="submit"
                              disabled={focusAreas.length === 0}
                              className={focusAreas.length === 0 ? 'pointer-events-none' : ''}
                           >
                              Next
                           </Button>
                        </span>
                     </TooltipTrigger>

                     {focusAreas.length === 0 && <TooltipContent>{t('please-select-one-interest')}</TooltipContent>}
                  </Tooltip>
               </TooltipProvider>
            </div>
         </div>
      </div>
   );
};

export default FocusAreaOnBoard;
