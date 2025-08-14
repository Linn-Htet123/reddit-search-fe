import { learnerMetaData } from "@/meta/metadata";
import { Metadata } from "next";

export const metadata: Metadata = learnerMetaData;

export default function Page() {
   return (
      <div>
         <h1>Student Page</h1>
         <p>This is the students page.</p>
      </div>
   );
}
