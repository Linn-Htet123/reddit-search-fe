import { useTranslations } from "next-intl";
import { z } from "zod";

export const SignupValidation = () => {
   const t = useTranslations();
   return z
      .object({
         username: z.string().min(1, t("UsernameRequired")),
         email: z.string({ message: t("EmailRequired") }).email({ message: t("EmailInvalid") }),
         password: z
            .string({ message: t("PasswordRequired") })
            .min(6, t("PasswordMinLength"))
            .max(20, t("PasswordMaxLength"))
            .regex(/^(?=.*[a-z])/, t("PasswordLowercase"))
            .regex(/^(?=.*[A-Z])/, t("PasswordUppercase"))
            .regex(/^(?=.*\d)/, t("PasswordNumber"))
            .regex(/^(?=.*[@$!%*?&])/, t("PasswordSpecialChar")),
         checkedAgree: z.array(z.string()).refine((value) => value.length > 0, {
            message: " ",
         }),
      })
      .required();
};

export type SignupType = z.infer<ReturnType<typeof SignupValidation>>;
