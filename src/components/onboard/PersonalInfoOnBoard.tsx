import ButtonGroupField from '../common/form/ButtonGroupField';
import { GENDER, GenderType } from '@/constants/gender';
import { useState } from 'react';
import { Mars, Venus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Label } from '../ui/label';
import { Slider } from '../ui/slider';
import { Button, buttonVariants } from '../ui/button';
import { cn } from '@/lib/utils';
import SelectField from '../common/form/SelectField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PersonalOnBoardValidation, PersonalOnBoardType } from '@/validations/onboard/person-info';
import { Form } from '../ui/form';

export const PersonalInfoOnBoard = () => {
   const t = useTranslations();
   const [gender, setGender] = useState<GenderType>(GENDER.MALE);
   const MIN_AGE = 10;
   const MAX_AGE = 50;

   const form = useForm<PersonalOnBoardType>({
      resolver: zodResolver(PersonalOnBoardValidation()),
      defaultValues: {
         age: 20,
         education: '',
      },
   });

   const age = form.watch('age');

   const onSubmit = (data: PersonalOnBoardType) => {
      // This function runs if the form data is valid.
      // console.log({ ...data, gender });
      alert('Form submitted successfully!' + JSON.stringify({ ...data }));
   };

   return (
      <div>
         <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('let-get-started')}</h1>
         <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t('on-boarding-description')}</p>

         <div>
            <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)}>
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
                  <div className="mb-3">
                     <Label className="sm:text-base text-sm font-normal">{t('age')}</Label>
                     <div className="flex items-center gap-4">
                        <Slider
                           className="mt-0 pt-0"
                           value={[age]}
                           max={MAX_AGE}
                           min={MIN_AGE}
                           step={1}
                           onValueChange={(val) => form.setValue('age', val[0], { shouldValidate: true })}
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

                  <div className="my-8">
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
                  </div>
                  <div className="flex justify-end gap-2">
                     <Button variant="outline">Skip</Button>
                     <Button type="submit">Next</Button>
                  </div>
               </form>
            </Form>
         </div>
      </div>
   );
};
