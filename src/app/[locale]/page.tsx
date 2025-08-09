"use client";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { sendGAEvent } from "@next/third-parties/google";

export default function HomePage() {
   const t = useTranslations();

   return (
      <div>
         <h1 className="text-4xl font-bold">{t("description")}</h1>
         <div className="mt-4">

            <button
               onClick={() => sendGAEvent("event", "buttonClicked", { value: "xyz" })}
               className={buttonVariants()}
            >
               Click event
            </button>
         </div>
      </div>
   );
}
