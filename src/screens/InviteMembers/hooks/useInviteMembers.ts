/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthRoutes } from "@/routes/auth.routes";
import { inviteMembers } from "@/service/team.service";
import { useState } from "react";
import { usePush } from "@/utils/usePush";
import { useToast } from "@/utils/useToast";

const useInviteMembers = () => {
  const { handleNavigation } = usePush();
  const { successToast, errorToast } = useToast();
  const [emails, setEmails] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const onChange = (value: string[]) => {
    setEmails(value);
  };

  const inviteNewTeamMembers = async () => {
    if (emails.length < 1){
      return errorToast("Please enter an email")
    } 
    setIsLoading(true);
    try {
      const invitees = emails.map((item) => ({
        email: item,
      }));
      await inviteMembers({ invitees });
      successToast("Member Invite Success!");
      handleNavigation(AuthRoutes.subscription);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const handleSkip = () => {
    handleNavigation(AuthRoutes.subscription);
  }
  
  return {
    inviteNewTeamMembers,
    isLoading,
    onChange,
    handleSkip,
  };
};

export default useInviteMembers;
