import { usePost } from "../services/teacherServices";

export const useGetPost = () => {
   const { data, isLoading } = usePost();
   return {
      data ,
      isLoading,
   };
};
