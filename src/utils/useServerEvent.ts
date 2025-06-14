/* eslint-disable @typescript-eslint/no-explicit-any */
import { SERVER_SENT_URL } from "@/constants";
import { useEffect, useState } from "react";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { getToken } from "./utils";

const useServerEvent = (eventName: string) => {
  const [data, setData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const token = await getToken();

      await fetchEventSource(SERVER_SENT_URL, {
        method: "GET",
        headers: {
          Accept: "text/event-stream",
          Authorization: `Bearer ${token || ""}`,
        },
        async onopen(res) {
          if (res.ok && res.status === 200) {
            console.log("Connection made ", res);
          } else if (
            res.status >= 400 &&
            res.status < 500 &&
            res.status !== 429
          ) {
            console.log("Client side error ", res);
          }
        },
        onmessage(event) {
          // console.log(event);
          const parsedData = JSON.parse(event.data);
          // console.log(parsedData);
          setData(parsedData);
        },
        onclose() {
          console.log("Connection closed by the server");
        },
        onerror(err) {
          setError(err);
          console.log("There was an error from server", err);
        },
      });
    };

    fetchData();
  }, [eventName]);
  return {
    data,
    error,
  };
};

export default useServerEvent;
