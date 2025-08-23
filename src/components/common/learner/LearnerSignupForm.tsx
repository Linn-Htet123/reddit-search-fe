import InputField from '../form/InputField';
import { CheckboxGroupField } from '../form/CheckboxGroupField';
import { useLearnerSignup } from '@/hooks/auth/useLearnerSignup';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export default function LearnerSignupForm() {
   const t = useTranslations();

   const options = [{ value: 'checkedAgree', label: t('I agree to all Terms and Conditions') }];
   const { signupForm: form, onSignupSubmit: onSubmit } = useLearnerSignup();

   return (
      <Form {...form}>
         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 ">
            <InputField
               control={form.control}
               name="username"
               label={t('Username')}
               placeholder={t('Enter your username')}
            />
            <InputField control={form.control} name="email" label={t('Email')} placeholder={t('Enter your email')} />
            <InputField
               control={form.control}
               name="password"
               label={t('Password')}
               placeholder={t('Enter your password')}
               type="password"
            />
            <CheckboxGroupField control={form.control} name="checkedAgree" options={options} />
            <Button type="submit" className="w-full mb-2">
               {t('Signup')}
            </Button>
         </form>
      </Form>
   );
}
