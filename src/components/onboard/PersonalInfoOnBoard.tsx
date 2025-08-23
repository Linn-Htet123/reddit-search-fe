import ButtonGroupField from '../common/form/ButtonGroupField';
import { GENDER, GenderType } from '@/constants/gender';
import { useState } from 'react';
import { Mars, Venus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Label } from '../ui/label';
import { Slider } from '../ui/slider';
import { buttonVariants } from '../ui/button';
import { cn } from '@/lib/utils';
import SelectField from '../common/form/SelectField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PersonalOnBoardValidation } from '@/validations/onboard/person-info';
import { Form } from '../ui/form';

export const PersonalInfoOnBoard = () => {
   const t = useTranslations();
   const [gender, setGender] = useState<GenderType>(GENDER.MALE);
   const MIN_AGE = 10;
   const MAX_AGE = 50;

   const form = useForm({
      resolver: zodResolver(PersonalOnBoardValidation()),
      defaultValues: {
         age: 20,
         education: '',
      },
   });

   const age = form.watch('age');

   return (
      <div>
         <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('let-get-started')}</h1>
         <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t('on-boarding-description')}</p>

         <div>
            <Label className="sm:text-base text-sm font-normal mb-2">{t('gender')}</Label>
            <ButtonGroupField
               options={[
                  {
                     value: GENDER.MALE,
                     label: t('male'),
                     icon: <Mars />,
                  },
                  {
                     value: GENDER.FEMALE,
                     label: t('female'),
                     icon: <Venus />,
                  },
               ]}
               value={gender}
               onChange={(value) => setGender(value as GenderType)}
            />

            <form action="">
               <Form {...form}>
                  <div className="mb-3">
                     <Label className="sm:text-base text-sm font-normal">{t('age')}</Label>
                     <div className="flex items-center gap-4">
                        <Slider
                           value={[age]}
                           max={MAX_AGE}
                           min={MIN_AGE}
                           step={1}
                           onValueChange={(val) => form.setValue('age', val[0])}
                        />
                        <div
                           className={cn(
                              buttonVariants({
                                 variant: 'ghost',
                                 className: 'bg-primary-muted border border-primary text-primary pointer-events-none',
                              })
                           )}
                        >
                           {age}
                        </div>
                     </div>
                     {form.formState.errors.age && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.age.message}</p>
                     )}
                  </div>

                  <SelectField
                     control={form.control}
                     name="education"
                     label="Education Level"
                     placeholder="Select education level"
                     options={[
                        { value: 'high_school', label: 'High School' },
                        { value: 'bachelor', label: 'Bachelor' },
                        { value: 'master', label: 'Master' },
                        { value: 'phd', label: 'PhD' },
                        { value: 'other', label: 'Other' },
                     ]}
                  />
               </Form>
            </form>
         </div>
      </div>
   );
};
