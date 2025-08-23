import { SignupType, SignupValidation } from '@/validations/learner/signup';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

export const useLearnerSignup = () => {
   const [isSignupSuccess] = useState(false);
   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         username: '',
         email: '',
         password: '',
         checkedAgree: [],
      },
   });

   const onSignupSubmit = () => {
      // console.log(data)
   };

   return { signupForm, onSignupSubmit, isSignupSuccess };
};
