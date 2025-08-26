import { Metadata } from 'next';
import { Organization, WebSite } from 'schema-dts';
import { homeMetaData } from '@/meta/metadata';
import ENV from '@/config/constants';

export const metadata: Metadata = homeMetaData;

export default function HomePage() {
   const organizationSchema: Organization = {
      '@type': 'Organization',
      name: '[Maymyan]',
      url: ENV.BASE_URL,
   };

   const websiteSchema: WebSite = {
      '@type': 'WebSite',
      name: '[MayMyan]',
      url: ENV.BASE_URL,
      potentialAction: {
         '@type': 'SearchAction',
         target: {
            '@type': 'EntryPoint',
            urlTemplate: `${ENV.BASE_URL}/search?q={search_term_string}`,
         },
      },
   };

   return (
      <div className="h-dvh">
         <div className="relative isolate px-6 lg:px-8">
            <div className="mx-auto max-w-2xl py-32">
               <div className="hidden sm:mb-8 sm:flex sm:justify-center">
                  <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
                     Announcing our next round of funding.{' '}
                     <a href="mailto:info@maymyan.org" className="font-semibold text-indigo-400">
                        <span aria-hidden="true" className="absolute inset-0"></span>
                        Contact <span aria-hidden="true">&rarr;</span>
                     </a>
                  </div>
               </div>

               <div className="text-center">
                  <h1 className="text-7xl font-semibold tracking-tight text-balance text-primary sm:text-7xl">
                     MayMyan
                  </h1>
                  <p className="mt-8 text-lg font-medium text-pretty sm:text-xl/8">
                     This is an educational web app to post questions, comment, and interact with others.
                  </p>
               </div>
            </div>
         </div>

         {/* ✅ JSON-LD script block */}
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
         />
      </div>
   );
}
