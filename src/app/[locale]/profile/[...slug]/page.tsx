'use client';
import Container from '@/components/common/Container';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import ProfileInfo from '@/components/profile/ProfileInfo';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ROLES, RoleType } from '@/constants';
import { useValidateSlug } from '@/hooks/common/useValidateSlug ';
import React, { use, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileExperienceList } from '@/components/profile/ProfileExperienceList';

interface ProfilePageProps {
   params: Promise<{
      slug?: string[];
   }>;
}

const ProfilePage = ({ params }: ProfilePageProps) => {
   const { slug } = use(params);

   const validators = useMemo(
      () => [
         (value: string) => [ROLES.EDUCATOR, ROLES.LEARNER].includes(value as RoleType),
         (value: string) => /^\d+$/.test(value),
      ],
      []
   );

   useValidateSlug(slug, validators);

   return (
      <Container maxWidth="full" className="my-4">
         <div className="w-full mt-8 relative">
            <Card className="px-5 py-4">
               <div className="flex w-full gap-6">
                  <div className="flex-shrink-0">
                     <div className="flex flex-col items-center w-32">
                        <ProfileAvatar
                           name="Thar Lin Htet"
                           role="Educator"
                           initials="JD"
                           imageUrl="https://template.canva.com/EAFe2pEjKjQ/1/0/1600w-tK46u2vZgPY.jpg"
                        />
                     </div>
                  </div>

                  <div className="flex flex-1 justify-between items-start">
                     <div className="flex-1">
                        <ProfileInfo bio="Passionate about early childhood learning. I help Grade 1 students build strong foundations in Burmese, English, and basic math with fun and interactive methods." />
                     </div>
                     <div className="relative px-20 flex items-start gap-10">
                        <div>
                           <h1 className="text-lg font-bold text-center">Answers</h1>
                           <div className="flex justify-center mt-2">
                              <Badge variant="outline" className="font-bold text-center px-5">
                                 1K
                              </Badge>
                           </div>
                        </div>
                        <div>
                           <h1 className="text-lg font-bold text-center">Correct Answers</h1>
                           <div className="flex justify-center mt-2">
                              <Badge variant="outline" className="font-bold text-center px-5">
                                 900
                              </Badge>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </Card>
         </div>
         {/* <div className="w-full grid grid-cols-12 gap-3 mt-4">
            <div className="col-span-4">
               <Card>
                  <CardContent>
                     <ProfileExperienceList
                        experiences={[
                           {
                              title: 'Senior Web Developer',
                              description:
                                 'Led frontend development using React, Vue, and Tailwind. Built reusable components and optimized performance.',
                              year: '2023 - Present',
                           },
                           {
                              title: 'Full Stack Developer',
                              description:
                                 'Developed and maintained applications using Node.js, Laravel, and MongoDB. Implemented REST APIs and authentication flows.',
                              year: '2021 - 2023',
                           },
                           {
                              title: 'Frontend Developer Intern',
                              description:
                                 'Worked on UI enhancements, bug fixes, and responsive layouts. Gained experience with Angular and Bootstrap.',
                              year: '2020 - 2021',
                           },
                        ]}
                        title="Experiences"
                     />
                  </CardContent>
               </Card>
            </div>
         </div> */}
         <div className="w-full relative mt-4">
            <Tabs defaultValue="account" className="w-full">
               <TabsList>
                  <TabsTrigger value="account">Account</TabsTrigger>
                  <TabsTrigger value="experiences">Experiences</TabsTrigger>
               </TabsList>
               <TabsContent value="account">
                  <Card>
                     <CardContent>Hello world</CardContent>
                  </Card>
               </TabsContent>
               <TabsContent value="experiences">
                  <Card>
                     <CardContent>
                        <ProfileExperienceList
                           experiences={[
                              {
                                 title: 'Senior Web Developer',
                                 description:
                                    'Led frontend development using React, Vue, and Tailwind. Built reusable components and optimized performance.',
                                 year: '2023 - Present',
                              },
                              {
                                 title: 'Full Stack Developer',
                                 description:
                                    'Developed and maintained applications using Node.js, Laravel, and MongoDB. Implemented REST APIs and authentication flows.',
                                 year: '2021 - 2023',
                              },
                              {
                                 title: 'Frontend Developer Intern',
                                 description:
                                    'Worked on UI enhancements, bug fixes, and responsive layouts. Gained experience with Angular and Bootstrap.',
                                 year: '2020 - 2021',
                              },
                           ]}
                           title="Experiences"
                        />
                     </CardContent>
                  </Card>
               </TabsContent>
            </Tabs>
         </div>
      </Container>
   );
};

export default ProfilePage;
