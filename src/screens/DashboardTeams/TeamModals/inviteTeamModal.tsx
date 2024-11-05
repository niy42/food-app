/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Dispatch, SetStateAction } from "react";
import { PFButton } from "@/components/PFButton";
import AddIcon from "@mui/icons-material/Add";
import styles from "./inviteTeamModal.module.css";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { imgDumyData } from "@/screens/DashboardTeams/constant";

interface InviteTeamModalProps {
  setActiveModalId: Dispatch<SetStateAction<any | null>>;
  setAnchorEl: Dispatch<SetStateAction<HTMLElement | null>>;
}
export const dummyData = [
  { id: 1, name: "john@gmail.com", value: "john value" },
  { id: 2, name: "john@gmail.com", value: "john value" },
  { id: 3, name: "john@gmail.com", value: "john value" },
  { id: 4, name: "john@gmail.com", value: "john value" },
];
export const InviteTeamModal: React.FC<InviteTeamModalProps> = ({
  setActiveModalId,
  setAnchorEl,
}) => {
  const [dummyDataitems, setDummyDataitems] = useState(dummyData);

  const addItem = () => {
    const newItem = { id: dummyDataitems.length + 1, name: "", value: "" }; // Add properties based on your data structure
    setDummyDataitems([...dummyDataitems, newItem]);
  };

  const deleteItem = (id: number) => {
    setDummyDataitems(dummyDataitems.filter((item) => item.id !== id));
  };

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
  };
  const dataLength = imgDumyData.length;
  const ModalItems = () => {
    return (
      <>
        {dummyDataitems.map((item) => (
          <Box key={item.id} className="flex items-center mb-4">
            <PFTextField value={item.name} />
            <PFTextField select value={item.value} />
            <CloseIcon className="ml-2" onClick={() => deleteItem(item.id)} />
          </Box>
        ))}
        <PFButton
          onClick={addItem}
          className="bg-transparent text-black text-base font-semibold"
        >
          Add role <AddIcon />
        </PFButton>
      </>
    );
  };
  const SelectedImg = () => {
    const firstThreeImages = [];
    for (let i = 0; i < 3; i++) {
      firstThreeImages.push(imgDumyData[i]);
    }
    return (
      <>
        <Box className="flex gap-2">
          {" "}
          {firstThreeImages.map((imgItems, index) => (
            <PFAvatarVisual
              key={index}
              className="rounded-full absolute"
              size={50}
              imageLink={imgItems.imgUrl}
            />
          ))}
        </Box>
      </>
    );
  };
  return (
    <Box className="">
      <Box className="flex justify-between items-center">
        <Typography className="text-2xl font-semibold !font-cormorant text-textColor">
          Invite team members
        </Typography>
        <CloseIcon onClick={handleClose} />
      </Box>
      <Typography className="text-textColorGray500 mb-4">
        Everyone is always welcome to enjoy a great meal
      </Typography>
      <form action="submit">
        <Box className={`${styles.noScrollBar} h-60 overflow-y-scroll `}>
          {<ModalItems />}
        </Box>
        <Box className="flex gap-x-6 py-4">
          <Box>
            {" "}
            <SelectedImg />{" "}
          </Box>
          <Typography className="text-lg my-3">
            {dataLength} No member added
          </Typography>
        </Box>
        <Box className="w-full flex justify-between px-4">
          <PFButton
            onClick={handleClose}
            className="bg-transparent text-base font-semibold px-20 text-black  border-solid border border-textColorGray500"
          >
            Cancle
          </PFButton>{" "}
          <PFButton className=" text-base font-semibold px-14">
            Create group
          </PFButton>
        </Box>
      </form>
    </Box>
  );
};
