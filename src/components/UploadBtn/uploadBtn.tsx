/* eslint-disable @typescript-eslint/no-explicit-any */
import { inviteBulkTeamMembers } from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { CircularProgress } from "@mui/material";
import React, { useRef, useState } from "react";

export const UploadBtn = ({
  onAfterUpload,
}: {
  onAfterUpload?: () => void;
}) => {
  const fileInputRef = useRef<any | null>(null);
  const [isFileLoading, setIsFileLoading] = useState(false);
  const { successToast, errorToast } = useToast();
  // const {isAdmin, } = useUser();

  const handleUploadClick = () => {
    fileInputRef?.current?.click?.();
  };

  const handleImageChange = async (event: any) => {
    setIsFileLoading(true);
    try {
      const formData = new FormData();
      const file = event.target.files[0];
      const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
      if (file) {
        if (file.size >= MAX_FILE_SIZE) {
          setIsFileLoading(false);
          errorToast("File size must be less than 5MB.");
          return;
        }
        formData.append("file", file);
        await inviteBulkTeamMembers(formData);
        successToast("Bulk invite successful!");
        onAfterUpload?.();
      }
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsFileLoading(false);
  };

  return (
    <>
      {isFileLoading ? (
        <CircularProgress size={20} />
      ) : (
        <button className="underline text-sm" onClick={handleUploadClick}>
          Upload csv
          <input
            type="file"
            accept=".csv"
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
        </button>
      )}
    </>
  );
};
