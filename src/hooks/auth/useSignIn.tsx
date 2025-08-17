import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInType, SignInValidation } from "@/validations/common/signin";

export const useSignIn = () => {
   const signInForm = useForm<SignInType>({
      resolver: zodResolver(SignInValidation()),
      defaultValues: {
         email: "",
         password: "",
         rememberMe:false
      },
   });
   const onSignInSubmit = () => {
      // console.log("Signup Data:", data);
   };

   return { signInForm, onSignInSubmit };
};
