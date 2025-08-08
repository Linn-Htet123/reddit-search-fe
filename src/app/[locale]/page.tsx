"use client";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { counter } from "@/stores";

export default function HomePage() {
   const t = useTranslations();
   const { count, decrement, increment } = counter();

   return (
      <div>
         <h1 className="text-4xl font-bold">{t("description")}</h1>
         <div className="mt-4">
            <p className="text-lg">Count: {count}</p>
            <button onClick={increment} className={buttonVariants()}>
               Increment
            </button>
            <button onClick={decrement} className={buttonVariants()}>
               Decrement
            </button>
         </div>
      </div>
   );
}
