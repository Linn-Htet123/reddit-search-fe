import Register from "@/../public/assets/register-image.png";
import Image from "next/image";
import Logo from "@/../public/assets/logo-white.png";
import { BookOpen, GraduationCap } from "lucide-react";
import { Form } from "../ui/form";
import ButtonGroupField from "../common/ButtonGroupField";
import { useSignup } from "@/hooks/learner/auth/useSignup";
import { Button } from "../ui/button";
import InputField from "../common/InputField";
import { CheckboxGroupField } from "../common/CheckboxField";
import GoogleIcon from "@/../public/assets/google-icon.svg";
import Link from "next/link";

export default function LearnerRegister() {
   const options = [{ value: "checkedAgree", label: "I agree to all Terms and Condition" }];

   const { signupForm: form, onSignupSubmit: onSubmit } = useSignup();

   return (
      <div className="grid grid-cols-1 md:grid-cols-2 h-full max-h-[90vh]">
         <div className="relative hidden md:block h-full">
            <Image src={Register} alt="Register image" priority={true} fill className=" absolute object-cover" />
            <div className="absolute w-full h-full top-0 left-0 bottom-0 right-0 bg-black opacity-40"></div>
            <div className="absolute top-10 left-5">
               <Image src={Logo} width={200} height={200} loading="lazy" alt="Logo" />
            </div>
            <div className="absolute bottom-10 right-5 space-y-2 text-right">
               <h1 className="font-bold text-white text-[64px] leading-tight italic">
                  Ask,
                  <br /> Learn <br />& Grow
               </h1>
               <p className="text-white">Join us to explore a world of learning and opportunities.</p>
            </div>
         </div>
         <div className="lg:px-10 md:px-7 px-5 py-8 md:py-5 lg:py-10 overflow-y-auto h-full">
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">Sign up</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">
               Create an account to ask your questions, share your knowledge, and connect with a learning community.
            </p>
            <div>
               <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 ">
                     <ButtonGroupField
                        control={form.control}
                        name="role"
                        options={[
                           { value: "learner", label: "Learner", icon: <GraduationCap /> },
                           { value: "educator", label: "Educator", icon: <BookOpen /> },
                        ]}
                     />
                     <InputField
                        control={form.control}
                        name="username"
                        label="Username"
                        placeholder="Enter your username"
                     />
                     <InputField
                        control={form.control}
                        name="email"
                        label="Email"
                        placeholder="Enter your email address"
                     />
                     <InputField
                        control={form.control}
                        name="password"
                        label="Password"
                        placeholder="Enter your password"
                     />
                     <CheckboxGroupField control={form.control} name="checkedAgree" options={options} />
                     <Button type="submit" className="w-full mb-2">
                        Sign up
                     </Button>
                     <p className="text-base text-gray-600 text-center mb-2">or</p>
                     <Button type="button" variant="outline" className="w-full m-0">
                        Sign up with Google{" "}
                        <span>
                           <Image src={GoogleIcon} width={20} height={20} alt="Google icon" />
                        </span>
                     </Button>
                     <p className="text-sm text-gray-500 mt-3">
                        Already have an account?{" "}
                        <Link href="/login" className="text-blue-600 hover:underline">
                           Sign in
                        </Link>
                     </p>
                  </form>
               </Form>
            </div>
         </div>
      </div>
   );
}
