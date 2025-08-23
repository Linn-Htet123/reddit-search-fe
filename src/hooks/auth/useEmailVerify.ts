import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OTPVerifyForm, OTPVerifyType } from "@/validations/common/otp-verify";

export const useEmailVerify = () => {
   const emailVerifyForm = useForm<OTPVerifyType>({
      resolver: zodResolver(OTPVerifyForm()),
      defaultValues:{
        pin:""
      }
   });
   const onEmailVerifySubmit = () => {
      // console.log("Signup Data:", data);
   };

   return { emailVerifyForm, onEmailVerifySubmit };
};
