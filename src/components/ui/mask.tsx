import Image from "next/image";
import React from "react";

export interface MaskProps {
   background: string | import("../../../node_modules/next/dist/shared/lib/get-img-props").StaticImport;
   children: React.ReactNode;
}
const Mask = ({ background, children }: MaskProps) => {
   return (
      <div className="relative hidden md:block h-full">
         <Image src={background} alt="Background image" priority={true} fill className="absolute object-cover" />
         <div className="absolute inset-0 bg-black opacity-70"></div>
         <div className="absolute inset-0 flex justify-center items-center w-full h-full">
            <div className="px-15">{children}</div>
         </div>
      </div>
   );
};

export default Mask;
