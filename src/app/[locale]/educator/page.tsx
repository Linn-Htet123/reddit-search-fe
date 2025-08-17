"use client";
import { educatorMetaData } from "@/meta/metadata";
import { usePost } from "@/services/teacher/teacherServices";
import { Metadata } from "next";

export const metadata: Metadata = educatorMetaData;

export default function Page() {
   const { data, isLoading } = usePost();
   if (isLoading) {
      return <div>Loading...</div>;
   }

   return (
      <div>
         <h1>Posts list:</h1>
         <ul>
            {data?.map((post) => (
               <li key={post.id}>
                  <h2>{post.title}</h2>
               </li>
            ))}
         </ul>
      </div>
   );
}
