import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import {Button} from "@/components/ui/button";

export default function HomePage() {
   const t = useTranslations();
   return (
      <div>
         <h1 className="text-4xl font-bold">{t("description")} </h1>
         <Button>About us</Button>
      </div>
   );
}
