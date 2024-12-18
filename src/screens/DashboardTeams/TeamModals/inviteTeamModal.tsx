/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Typography } from "@mui/material";
import React, { Component, useRef, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Dispatch, SetStateAction } from "react";
import { PFButton } from "@/components/PFButton";
import AddIcon from "@mui/icons-material/Add";
import styles from "./teamModal.module.css";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { imgDummyData } from "@/screens/DashboardTeams/constant";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFDropdown } from "@/components/PFDropdown";

interface InviteTeamModalProps {
  setActiveModalId: Dispatch<SetStateAction<any | null>>;
  setAnchorEl: Dispatch<SetStateAction<HTMLElement | null>>;
}
export const dummyData = [
  { id: 1, name: "john@gmail.com", value: "john value" },
];
export const dataLength = imgDummyData.length;
export const SelectedImg = () => {
  const firstThreeImages = [];
  for (let i = 0; i < 3; i++) {
    firstThreeImages.push(imgDummyData[i]);
  }
  return (
    <>
      <Box component="div" className="flex flex-row px-3">
        {" "}
        {firstThreeImages.map((imgItems, index) => (
          <PFAvatarVisual
            key={index}
            className="rounded-full -ml-3 border border-solid border-textColor"
            size={35}
            imageLink={TableAvatar}
          />
        ))}
      </Box>
    </>
  );
};

export const InviteTeamModal: React.FC<InviteTeamModalProps> = ({
  setActiveModalId,
  setAnchorEl,
}) => {
  const [dummyDataItems, setDummyDataItems] = useState(dummyData);
const [fields, setFields] = useState([""]); // Initial state with one text field
const [inputValues, setInputValues] = useState<any>({});
  const [selectedValues, setSelectedValues] = useState<{
    [key: string]: string;
  }>({});
  // const [getSelectedInputId, setGetSelectedInputId] = useState<string | null>();

  const addItem = () => {
    setFields((prevFields) => [...prevFields, ""]);
  };

  const deleteItem = (id: number) => {
    setFields(fields.filter((_, index) => index !== id));
    setSelectedValues((prevState) => {
      const { [id]: _, ...rest } = prevState;
      return rest;
    });
  };

  const handleInputChange = (index: number, event: any) => {
    const { value } = event.target;
    setInputValues((prevValues: any) => ({
      ...prevValues,
      [index]: value,
    }));
  };

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
  };
  const selectedDefaultValueArray = [
    "Product Manager",
    "Frontend Engineer",
    "Backend Engineer",
    "DevOps Engineer",
    "Desk Operator",
    "Marketing Operations",
    "Others",
  ];

  const ModalItems = () => {
    return (
      <>
        {fields.map((item, index) => (
          <Box key={index} className="flex items-center mb-2">
            {/* note this bug i will fix it later (value does not store when another input is added.) */}
            <PFTextField
              inputClasses=" !rounded-r-none"
              value={inputValues[index] || ""}
              onChange={(event) => handleInputChange(index, event)}
            />
            {/* note this bug i will fix it later */}
            <PFDropdown
              isForm
              value={selectedValues[index]}
              // value={selectedValues[item.id]}
              textFieldProps={{
                inputClasses: "!rounded-l-none",
                id: String(index),
                // id: String(item.id),
              }}
              offset={{ vertical: -10, horizontal: -80 }}
              hasSearch
              maxHeight={330}
              dialogWidth={402}
              itemClassName={`${styles.removePaddingSec}`}
              dialogBodyClassName={`${styles.noScrollBar}`}
              onSelect={(selectedValue) => {
                setSelectedValues((prevState) => ({
                  ...prevState,
                  [index]: selectedValue,
                  // [item.id]: selectedValue,
                }));
              }}
              options={[
                ...selectedDefaultValueArray.map((arrayValue) => ({
                  value: arrayValue,
                  name: arrayValue,
                  component: (
                    <button
                      key={index}
                      // key={item.id}
                      className="text-start text-textColorGray900"
                    >
                      {arrayValue}
                    </button>
                  ),
                })),
              ]}
            />
            <CloseIcon className="ml-2" onClick={() => deleteItem(index)} />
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

  return (
    <Box className="">
      <Box className="flex justify-between items-center">
        <Typography className="text-xl font-cormorant font-bold text-textColor mb-2">
          Invite team members
        </Typography>
        <CloseIcon onClick={handleClose} />
      </Box>
      <Typography className="text-sm text-textColorGray500 mb-3">
        Everyone is always welcome to enjoy a great meal
      </Typography>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        action="submit"
      >
        <Box className={`${styles.noScrollBar} h-60 overflow-y-scroll `}>
          {<ModalItems />}
        </Box>
        <Box className="flex gap-x-6 py-4 items-center">
          <Box>
            {" "}
            <SelectedImg />{" "}
          </Box>
          <Typography className="text-base text-textSecondaryGrey font-semibold font-jost">
            {dataLength} members already joined
          </Typography>
        </Box>
        <Box className="w-full flex justify-between ">
          <button
            onClick={handleClose}
            className="bg-transparent py-2 px-3 text-base font-semibold w-48 text-black rounded-full  border-solid border border-textColorGray500"
          >
            Cancel
          </button>{" "}
          <button className="  py-2 px-3 text-base text-white w-48 font-semibold rounded-full bg-orange">
            Create group
          </button>
        </Box>
      </form>
    </Box>
  );
};
