import Register from "@/../public/assets/register-image.png";
import Image from "next/image";
import Logo from "@/../public/assets/logo-white.png";
import { BookOpen, GraduationCap } from "lucide-react";
import { Button } from "../ui/button";
import GoogleIcon from "@/../public/assets/google-icon.svg";
import Link from "next/link";
import LearnerSignupForm from "../common/learner/LearnerSignupForm";
import EducatorSignupForm from "../common/educator/EducatorSignupForm";
import { useState } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { ROLES, RoleType } from "@/constants";

export default function SignupForm() {
   const t = useTranslations();
   const [role, setRole] = useState<RoleType>(ROLES.LEARNER);
   return (
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] h-full max-h-[90vh]">
         <div className="relative hidden md:block h-full">
            <Image src={Register} alt="Register image" priority={true} fill className="absolute object-cover" />
            <div className="absolute w-full h-full top-0 left-0 bottom-0 right-0 bg-black opacity-40"></div>
            <div className="absolute top-10 left-5">
               <Image src={Logo} width={200} height={200} loading="lazy" alt="Logo" />
            </div>
            <div className="absolute bottom-10 right-5 space-y-2 text-right">
               <h1 className="font-bold text-white text-4xl leading-tight italic">
                  {t("Ask")}
                  <br /> {t("Learn")} <br />& {t("Grow")}
               </h1>
               <p className="text-white">Join us to explore a world of learning and opportunities.</p>
            </div>
         </div>
         <div className="lg:px-10 xl:px-17 md:px-7 px-5 py-8 md:py-5 lg:py-10 overflow-y-auto h-full">
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t("Signup")}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t("SignupDescription")}</p>
            <div>
               <div className="grid grid-cols-2 gap-2 mb-5">
                  <Button
                     onClick={() => setRole(ROLES.LEARNER)}
                     className={clsx(
                        "px-15 py-7 w-full md:text-base transition bg-white text-black border border-gray-300 hover:bg-[#E6F1FF] hover:text-primary ",
                        role === ROLES.LEARNER &&
                           "bg-[#E6F1FF] text-primary border-primary dark:bg-primary dark:text-black",
                     )}
                  >
                     <GraduationCap /> {t(ROLES.LEARNER)}
                  </Button>
                  <Button
                     onClick={() => setRole(ROLES.EDUCATOR)}
                     className={clsx(
                        "px-15 py-7 w-full md:text-base transition bg-white text-black border border-gray-300 hover:bg-[#E6F1FF] hover:text-primary",
                        role === ROLES.EDUCATOR &&
                           "bg-[#E6F1FF] text-primary border-primary dark:bg-primary dark:text-black",
                     )}
                  >
                     <BookOpen /> {t(ROLES.EDUCATOR)}
                  </Button>
               </div>

               {role === ROLES.LEARNER ? <LearnerSignupForm /> : <EducatorSignupForm />}

               <p className="text-base text-gray-600 text-center mb-2">or</p>
               <Button type="button" variant="outline" className="w-full m-0">
                  {t("GoogleSignup")}
                  <span>
                     <Image src={GoogleIcon} width={20} height={20} alt="Google icon" />
                  </span>
               </Button>
               <p className="text-sm text-gray-500 mt-3">
                  {t("AlreadySignedUp")}{" "}
                  <Link href="/login" className="text-blue-600 hover:underline">
                     {t("SignIn")}
                  </Link>
               </p>
            </div>
         </div>
      </div>
   );
}
