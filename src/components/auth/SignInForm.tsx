import Image from "next/image";
import Register from "@/../public/assets/register-image.png";
import Logo from "@/../public/assets/logo-white.png";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";
import GoogleIcon from "@/../public/assets/google-icon.svg";
import { Form } from "../ui/form";
import { useSignIn } from "@/hooks/auth/useSignIn";
import InputField from "../common/InputField";
import { CheckboxField } from "../common/CheckboxField";
import Link from "next/link";

export default function SignInForm() {
   const t = useTranslations();
   const { signInForm: form, onSignInSubmit: onSubmit } = useSignIn();

   return (
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] h-full md:h-[80vh]">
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
         <div className="lg:px-10 xl:px-17 md:px-7 px-5 py-8 md:py-5 lg:py-10 overflow-y-auto h-full flex flex-col justify-center">
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t("SignIn")}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t("SigninDescription")}</p>
            <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 ">
                  <InputField
                     control={form.control}
                     name="email"
                     label={t("Email")}
                     placeholder={t("Enter your email")}
                  />
                  <InputField
                     control={form.control}
                     name="password"
                     label={t("Password")}
                     placeholder={t("Enter your password")}
                     type="password"
                  />
                  <div className="flex flex-row justify-between items-center gap-2">
                     <CheckboxField control={form.control} name="rememberMe" label="Remember Me" />
                     <Link href="forgot-password" className="text-primary text-sm">
                        Forgot password?
                     </Link>
                  </div>
                  <Button type="submit" className="w-full mb-2">
                     {t("SignIn")}
                  </Button>
               </form>
            </Form>
            <p className="text-base text-gray-600 text-center mb-2">or</p>
            <Button type="button" variant="outline" className="w-full m-0">
               {t("GoogleSignup")}
               <span>
                  <Image src={GoogleIcon} width={20} height={20} alt="Google icon" />
               </span>
            </Button>
            <p className="text-sm text-gray-600 mt-4">
               {t("DontHaveAccount")}{" "}
               <Link href="/signup" className="text-primary font-semibold">
                  {t("SignUp")}
               </Link>
            </p>
         </div>
      </div>
   );
}
