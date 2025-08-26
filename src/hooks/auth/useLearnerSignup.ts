import { SignupType, SignupValidation } from '@/validations/learner/signup';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useLearnerRegister } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export const useLearnerSignup = () => {
   const [isSignupSuccess] = useState(false);
   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         fullName: '',
         email: '',
         password: '',
         checkedAgree: [],
      },
   });

   const { mutate: register } = useLearnerRegister();
   const onSignupSubmit = (data: SignupType) => {
      register(data, {
         onSuccess: () => {
            
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast(error?.response?.data?.error?.message || 'Registration failed. Please try again');
            }
         },
      });
   };

   return { signupForm, onSignupSubmit, isSignupSuccess };
};
