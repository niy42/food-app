/* eslint-disable @typescript-eslint/no-explicit-any */
import { getStoreCreditBalance } from "@/service/user.profile.service";
import { useEffect, useState } from "react";

function useUserStoreCredit(){
  const [isLoading, setIsLoading] = useState(false)
  const [storeCreditBalance, setStoreCreditBalance] = useState<null | {balance: number}>(null)

  async function fetchStoreCreditBalance(){
    setIsLoading(true)

    const {data } = await getStoreCreditBalance()
    setStoreCreditBalance(data)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchStoreCreditBalance()
  }, [])

  return { isLoading, storeCreditBalance}
}

export default useUserStoreCredit;
