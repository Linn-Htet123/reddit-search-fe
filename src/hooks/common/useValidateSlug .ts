'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

type SegmentValidator = (value: string) => boolean;

export const useValidateSlug = (slug?: string[], validators?: SegmentValidator[]) => {
   const router = useRouter();

   useEffect(() => {
      if (!slug) return;
      for (let i = 0; i < slug.length; i++) {
         const validator = validators?.[i];
         if (validator && !validator(slug[i])) {
            router.back();
            return;
         }

         if (!validator && slug[i].trim() === '') {
            router.back();
            return;
         }
      }
   }, [slug, validators, router]);
};
