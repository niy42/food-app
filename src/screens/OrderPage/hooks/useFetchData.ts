import { FetchTeamMembers } from "@/service/team.service";
import { useEffect, useState } from "react"

  function useFetchData(){
    const [teamMembers, setTeamMembers] = useState([])
    const [isLoadingTeamMembers, setLoadingTeamMembers] = useState(false)

    const getTeamMembers = async () => {
        setLoadingTeamMembers(true);
        try {
          const { data } = await FetchTeamMembers({});
          const { teamMembers: returnedTeamMembers } = data;
          setTeamMembers(returnedTeamMembers);
        } catch (error) {
          console.log(error);
        }
        setLoadingTeamMembers(false);
      };

      useEffect(() => {
        getTeamMembers()
      }, [])

  return { teamMembers, isLoadingTeamMembers, setLoadingTeamMembers}
}

export default useFetchData