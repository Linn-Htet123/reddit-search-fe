import Register from "@/../public/assets/register-image.png";
import Image from "next/image";
import Logo from "@/../public/assets/logo-white.png";
import { useTranslations } from "next-intl";
import { defaultSteps, Stepper } from "../ui/stepper";
import Mask from "../ui/mask";
import ButtonGroupField from "../common/ButtonGroupField";
import { GENDER, GenderType } from "@/constants/gender";
import { useState } from "react";
import { Mars, Venus } from "lucide-react";

export default function OnBoardingForm() {
   const t = useTranslations();
   const [gender, setGender] = useState<GenderType>(GENDER.MALE);

   return (
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] max-h-[90dvh] h-[90dvh]">
         <Mask background={Register}>
            <div className="absolute top-4 left-5">
               <Image src={Logo} width={200} height={200} loading="lazy" alt="Logo" />
            </div>
            <div className="absolute inset-0 flex justify-center items-center">
               <div className="px-15 pt-15">
                  <Stepper currentStep={0} steps={defaultSteps} />
               </div>
            </div>
         </Mask>
         <div className="lg:px-10 xl:px-17 md:px-7 px-5 py-8 md:py-5 lg:py-10 overflow-y-auto h-full">
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t("let-get-started")}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">
               {t("on-boarding-description")}
            </p>
            <div>
               <ButtonGroupField
                  options={[
                     {
                        value: GENDER.MALE,
                        label: t("male"),
                        icon: <Mars />,
                     },
                     {
                        value: GENDER.FEMALE,
                        label: t("female"),
                        icon: <Venus />,
                     },
                  ]}
                  value={gender}
                  onChange={(value) => setGender(value as GenderType)}
               >
                  <div>helo world</div>
               </ButtonGroupField>
            </div>
         </div>
      </div>
   );
}
