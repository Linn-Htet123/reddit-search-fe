import { SignupType, SignupValidation } from "@/validations/learner/signup";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export const useLearnerSignup = () => {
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
