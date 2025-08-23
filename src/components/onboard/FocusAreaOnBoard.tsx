import { useTranslations } from 'next-intl';

const FocusAreaOnBoard = () => {
   const t = useTranslations();
   return (
      <div>
         <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('learrning-interests')}</h1>
         <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">
            {t('learning-interests-description')}
         </p>

         <div>
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('interests')}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t('interests-description')}</p>
         </div>
      </div>
   );
};

export default FocusAreaOnBoard;
