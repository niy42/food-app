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
import { imgDummyData } from "@/screens/DashboardTeams/constant";
import TableAvatar from "@/assets/image/tableAvatar.jpg";

interface InviteTeamModalProps {
  setActiveModalId: Dispatch<SetStateAction<any | null>>;
  setAnchorEl: Dispatch<SetStateAction<HTMLElement | null>>;
}
export const dummyData = [
  { id: 1, name: "john@gmail.com", value: "john value" },
];
export const InviteTeamModal: React.FC<InviteTeamModalProps> = ({
  setActiveModalId,
  setAnchorEl,
}) => {
  const [dummyDataItems, setDummyDataItems] = useState(dummyData);

  const addItem = () => {
    const newItem = { id: dummyDataItems.length + 1, name: "", value: "" }; 
    setDummyDataItems([...dummyDataItems, newItem]);
  };

  const deleteItem = (id: number) => {
    setDummyDataItems(dummyDataItems.filter((item) => item.id !== id));
  };

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
  };
  const dataLength = imgDummyData.length;
  const ModalItems = () => {
    return (
      <>
        {dummyDataItems.map((item) => (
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
      firstThreeImages.push(imgDummyData[i]);
    }
    return (
      <>
        <Box component="div" className="flex flex-row">
          {" "}
          {firstThreeImages.map((imgItems, index) => (
            <PFAvatarVisual
              key={index}
              className="rounded-full -ml-3 border border-solid border-textColor"
              size={45}
              imageLink={TableAvatar}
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
