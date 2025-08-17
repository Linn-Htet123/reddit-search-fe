import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignupType, SignupValidation } from "@/validations/educator/signup";

export const useEducatorSignup = () => {
   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         username: "",
         email: "",
         password: "",
         checkedAgree: [],
      },
   });
   const onSignupSubmit = () => {
      // console.log("Signup Data:", data);
   };

   return { signupForm, onSignupSubmit };
};
