'use client';
import Container from '@/components/common/Container';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import ProfileInfo from '@/components/profile/ProfileInfo';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
// import { Ribbon } from '@/components/ui/ribbon';
import { ROLES, RoleType } from '@/constants';
import { useValidateSlug } from '@/hooks/common/useValidateSlug ';
import React, { use, useMemo } from 'react';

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
            {/* <Ribbon className="right-[-37px] top-[1px]">Educator</Ribbon> */}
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

                  {/* Right container: takes full remaining width */}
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
      </Container>
   );
};

export default ProfilePage;
