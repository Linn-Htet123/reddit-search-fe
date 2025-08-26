import { useTranslations } from 'next-intl';
import { AvatarList } from '../common/AvatarList';
import { Button } from '../ui/button';
import { useOnBoardStore } from '@/stores/zustand/onboard.store';

const BuildProfileOnBoard = () => {
   const t = useTranslations();
   const { backStep, setOnBoardAvatarId, onBoardAvatarId } = useOnBoardStore();

   // this data will be replace by the api later
   const avatar = [
      {
         id: 1,
         name: 'Avatar 1',
         imageUrl: 'https://template.canva.com/EAFe2pEjKjQ/1/0/1600w-tK46u2vZgPY.jpg',
      },
      {
         id: 2,
         name: 'Avatar 2',
         imageUrl: 'https://template.canva.com/EAFe1BFoxBs/1/0/1600w-w3Wcli-o3mk.jpg',
      },
      {
         id: 3,
         name: 'Avatar 2',
         imageUrl: 'https://template.canva.com/EAFewoMXU-4/1/0/1600w-0o0qE2T_kr8.jpg',
      },
      {
         id: 6,
         name: 'Avatar 2',
         imageUrl: 'https://template.canva.com/EAFewoMXU-4/1/0/1600w-0o0qE2T_kr8.jpg',
      },
      {
         id: 4,
         name: 'Avatar 1',
         imageUrl: 'https://template.canva.com/EAFe2pEjKjQ/1/0/1600w-tK46u2vZgPY.jpg',
      },
      {
         id: 5,
         name: 'Avatar 2',
         imageUrl: 'https://template.canva.com/EAFe1BFoxBs/1/0/1600w-w3Wcli-o3mk.jpg',
      },
   ];

   const handleSelectionChange = (id: number) => {
      setOnBoardAvatarId(id);
   };

   const handleClickBack = () => {
      backStep();
   };

   return (
      <div>
         <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('choose-your-avatar')}</h1>
         <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">
            {t('choose-your-avatar-description')}
         </p>

         <div>
            <AvatarList selectedAvatar={onBoardAvatarId} avatars={avatar} onChange={handleSelectionChange} />
         </div>
         <div className="flex justify-end gap-2 mt-8">
            <Button variant="outline" onClick={handleClickBack}>
               Back
            </Button>
            <Button type="submit">Finish</Button>
         </div>
      </div>
   );
};

export default BuildProfileOnBoard;
