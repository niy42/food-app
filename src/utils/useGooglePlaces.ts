/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { debounceHandler } from "./debounceHandler";
import { fetchGooglePlacesService } from "@/service/user.profile.service";

export function useGooglePlaces() {
const [isLoading, setIsLoading] = useState(false)
  const [places, setPlaces] = useState<any[]>([]);

  async function handleRequest(inputValue: string) {
    setIsLoading(true)
    const { suggestions } = await fetchGooglePlacesService({
      input: inputValue,
      includedRegionCodes: ["ng"],
    });
    const formatted = (suggestions || [])?.map((item: any) => ({
      name: item?.placePrediction?.text?.text,
      value: item?.placePrediction,
    }));
    setPlaces(formatted);
    setIsLoading(false)
  }

  function onSearch(inputValue: string) {
    debounceHandler(() => {
      handleRequest(inputValue);
    }, 700);
  }
  return {
    isLoading,
    places,
    onSearch,
  };
}
