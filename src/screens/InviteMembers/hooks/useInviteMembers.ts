import { AuthRoutes } from "@/routes/auth.routes";
import { inviteMembers } from "@/service/team.service";
import { useState } from "react";
import { usePush } from "@/utils/usePush";

const useInviteMembers = () => {
  const { handleNavigation } = usePush();

  const [emails, setEmails] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const onChange = (value: string[]) => {
    setEmails(value);
  };

  const inviteNewTeamMembers = async () => {
    setIsLoading(true);
    try {
      const invitees = emails.map((item) => ({
        email: item,
        role: ""
      }))
      await inviteMembers({ invitees });
      handleNavigation(AuthRoutes.subscription);
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  };
  return {
    inviteNewTeamMembers,
    isLoading,
    onChange,
  };
};

export default useInviteMembers;
