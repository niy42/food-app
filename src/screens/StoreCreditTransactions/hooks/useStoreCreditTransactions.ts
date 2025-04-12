import { useFormValidator } from "@/utils/useFormValidator";

interface SearchProps {
  search: string;
}
function useStoreCreditTransactions(){

    const formInstance = useFormValidator<SearchProps>({
      defaultValues: { search: "" },
      reValidateMode: "onChange",
    });

  const headers = ['Source', 'Date', 'Status', 'Amount', 'Balance After']

  return { formInstance, headers }
}

export default useStoreCreditTransactions;