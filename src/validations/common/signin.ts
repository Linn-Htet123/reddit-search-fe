import { useTranslations } from "next-intl";
import { z } from "zod";

export const SignInValidation = () => {
   const t = useTranslations();
   return z.object({
      email: z.string({ message: t("EmailRequired") }).email({ message: t("EmailInvalid") }),
      password: z.string({ message: t("PasswordRequired") }).min(6, t("PasswordMinLength")),
      rememberMe: z.boolean().optional(),
   });
};

export type SignInType = z.infer<ReturnType<typeof SignInValidation>>;
