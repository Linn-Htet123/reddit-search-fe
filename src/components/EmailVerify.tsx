import Image from "next/image";
import { Mail } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import Logo from "@/../public/assets/Black Brand With Icon.png"

export default function EmailVerfiy() {
   return (
      <div className="flex flex-col justify-center items-center gap-5 py-10 sm:py-20 px-5 md:px-30 ">
         <div>
            <Image src={Logo} width={200} height={200} alt="Logo" />
         </div>
         <Mail className="bg-primary sm:w-16 sm:h-16 w-13 h-13 p-4 rounded-full text-white" />
         <h1 className="text-xl">Please verify your email</h1>
         <div className="text-center text-sm sm:text-base">
            <h1>
               You're almost there! We sent an email to <span className="font-bold">client@gmail.com</span>
            </h1>
            <h1>
               Just click on the link in that email to complete your signup. If you don't see it, you may need to check
               your spam folder.
            </h1>
         </div>
         <h1 className="text-sm sm:text-base">Still can't find the email?</h1>
         <Button>Resend email</Button>
         <h1 className="text-sm sm:text-base">
            Need help?{' '}
            <span>
               <Link className="text-primary" href="contact-us">
                  Contact Us
               </Link>
            </span>
         </h1>
      </div>
   );
}
