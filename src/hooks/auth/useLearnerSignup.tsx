import { SignupType, SignupValidation } from "@/validations/learner/signup";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister } from "@/services/student/studentServices";
import { useState } from "react";

export const useLearnerSignup = () => {
   const [isSignupSuccess, setIsSignupSuccess] = useState(true);
   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         username: "",
         email: "",
         password: "",
         checkedAgree: [],
      },
   });

   const {mutate:register} = useRegister();
   const onSignupSubmit = (data:SignupType) => {
      register(data,{
         onSuccess:()=>{
            setIsSignupSuccess(true)
         }
      })
   };

   return { signupForm, onSignupSubmit, isSignupSuccess };
};
