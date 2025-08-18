import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
   const requested = await requestLocale;
   const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

   const messages =
      locale === "en"
         ? (await import(`../../locales/en/index`)).default
         : (await import(`../../locales/my/index`)).default;

   return {
      locale,
      messages,
   };
});
