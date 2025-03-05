/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Dispatch, SetStateAction } from "react";
import { PFButton } from "@/components/PFButton";
import AddIcon from "@mui/icons-material/Add";
import styles from "./teamModal.module.css";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { imgDummyData } from "@/screens/DashboardTeams/constant";
import DP from "@/assets/image/user-default.png";
import { BDTextField } from "@/components/FormFields/BDTextField";
import useInviteTeamModal from "./hooks/useInviteTeamModal";
import { BDDropdown } from "@/components/BDDropdown/BDDropdown";
import CircularProgress from "@mui/material/CircularProgress";
import { UploadBtn } from "@/components/UploadBtn";

interface InviteTeamModalProps {
  teamMembers: any;
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
}

export const dataLength = imgDummyData.length;
export const SelectedImg = ({ teamMembers }: { teamMembers: any[] }) => {
  return (
    <>
      <Box component="div" className="flex flex-row px-3">
        {" "}
        {teamMembers.length === 1 ? (
          <PFAvatarVisual
            className="rounded-full border border-solid border-textColor w-11 h-11"
            size={44}
            imageLink={teamMembers[0]?.invitee?.avatarUrl || DP}
          />
        ) : teamMembers.length >= 1 && teamMembers.length <= 2 ? (
          teamMembers.map((member, index: number) => (
            <PFAvatarVisual
              key={index}
              className="rounded-full -ml-3 border border-solid border-textColor"
              size={44}
              imageLink={member?.invitee?.avatarUrl || DP}
            />
          ))
        ) : (
          teamMembers
            .slice(0, 3)
            .map((member, index: number) => (
              <PFAvatarVisual
                key={index}
                className="rounded-full -ml-3 border border-solid border-textColor"
                size={44}
                imageLink={member?.invitee?.avatarUrl || DP}
              />
            ))
        )}
      </Box>
    </>
  );
};

export const InviteTeamModal: React.FC<InviteTeamModalProps> = ({
  teamMembers,
  handleClose,
  handleFetchTeamGroup,
}) => {
  const {
    formInstance,
    onSubmit,
    fields,
    isLoading,
    selectedValues,
    setSelectedValues,
    addItem,
    deleteItem,
    selectedDefaultValueArray,
  } = useInviteTeamModal({ handleClose });
  const { handleSubmit, control } = formInstance;

  const ModalItems = () => {
    return (
      <>
        {fields.map((item, index) => (
          <Box key={index} className="flex items-center mb-2">
            <BDTextField control={control} name={`invitee${index}.email`} />
            {/* note this bug i will fix it later */}
            <BDDropdown
              control={control}
              name={`invitee${index}.role`}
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
              itemTextClassName="text-sm"
              options={[
                ...selectedDefaultValueArray.map((arrayValue) => ({
                  value: arrayValue,
                  name: arrayValue,
                  component: (
                    <button
                      key={index}
                      // key={item.id}
                      className="text-start text-textColorGray900 text-xs font-medium"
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
          Add employee <AddIcon />
        </PFButton>
      </>
    );
  };

  return (
    <Box className="">
      <Box className="flex justify-between items-center">
        <Box className="flex flex-row gap-x-4 items-center">
          <Typography className="text-xl font-cormorant font-bold text-textColor mb-2">
            Invite team members
          </Typography>
          <UploadBtn onAfterUpload={handleFetchTeamGroup} />
        </Box>
        <CloseIcon onClick={handleClose} />
      </Box>
      <Typography className="text-sm text-textColorGray500 mb-3">
        Everyone is always welcome to enjoy a great meal
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box className={`${styles.noScrollBar} h-60 overflow-y-scroll `}>
          {<ModalItems />}
        </Box>
        <Box className="flex gap-x-6 py-4 items-center">
          <Box>
            {" "}
            {teamMembers && !!teamMembers?.length && (
              <SelectedImg teamMembers={teamMembers} />
            )}{" "}
          </Box>
          <Typography className="text-base text-textSecondaryGrey font-semibold font-jost">
            {teamMembers && !!teamMembers?.length ? teamMembers?.length : "No"}{" "}
            member(s) already joined
          </Typography>
        </Box>
        <Box className="w-full flex justify-between ">
          <button
            type="button"
            onClick={handleClose}
            className="bg-transparent py-2 px-3 text-base font-semibold w-48 text-black rounded-full  border-solid border border-textColorGray500"
          >
            Cancel
          </button>{" "}
          <button
            className="  py-2 px-3 text-base text-white w-48 font-semibold rounded-full bg-orange"
            type="submit"
          >
            {isLoading ? (
              <CircularProgress className="text-white" size={24} />
            ) : (
              "Send invite"
            )}
          </button>
        </Box>
      </form>
    </Box>
  );
};
