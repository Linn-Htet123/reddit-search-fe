import { useLearnerSignup } from '@/hooks/auth/useLearnerSignup';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import InputField from '../form/InputField';
import { CheckboxGroupField } from '../form/CheckboxGroupField';
import { Spinner } from '@/components/ui/shadcn-io/spinner';

export default function LearnerSignupForm() {
   const t = useTranslations();

   const options = [{ value: 'checkedAgree', label: t('agree-terms') }];
   const { signupForm: form, onSignupSubmit: onSubmit, isRegisteringLoading } = useLearnerSignup();

   return (
      <Form {...form}>
         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 ">
            <InputField
               control={form.control}
               name="fullName"
               label={t('Username')}
               placeholder={t('enter-username')}
            />
            <InputField control={form.control} name="email" label={t('Email')} placeholder={t('enter-email')} />
            <InputField
               control={form.control}
               name="password"
               label={t('Password')}
               placeholder={t('enter-password')}
               type="password"
            />
            <CheckboxGroupField control={form.control} name="checkedAgree" options={options} />
            <Button type="submit" className="w-full mb-2" disabled={isRegisteringLoading}>
               {isRegisteringLoading ? <Spinner /> : t('signup')}
            </Button>
         </form>
      </Form>
   );
}
