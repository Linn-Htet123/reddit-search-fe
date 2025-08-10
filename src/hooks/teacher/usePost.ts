import { usePost } from "../../services/teacher/teacherServices";

export const useGetPost = () => {
   const { data, isLoading } = usePost();
   return {
      data,
      isLoading,
   };
};
