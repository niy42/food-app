/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, MenuItem, Radio, RadioGroup, Typography } from "@mui/material";
import React, { useState } from "react";
import { menuItemSubData } from "../../PaymentType";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "./teamModal.module.css";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import Checkbox from "@/assets/svg/Checkbox.svg";
import Plus from "@/assets/svg/plus.svg";
import useCreateTeamModal from "./hooks/useCreateTeamModal";
import { PFButton } from "@/components/PFButton";
import DP from "@/assets/image/user-default.png";

interface NewItem {
  id: number;
  value: any;
}
interface CreateTeamModalProps {
  headerText: string;
  buttonActionText: string;
  teamMembers?: any;
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
  handleSelectedGroup?: () => void;
  selectedGroup?: any;
}
export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  headerText,
  buttonActionText,
  teamMembers,
  handleClose,
  handleFetchTeamGroup,
  selectedGroup,
  ...props
}) => {
  const { handleSelectedGroup } = props;
  // const [selectedInputArray, setSelectedInputArray] = useState<NewItem[]>([]);
  const [inputValues, setInputValues] = useState<string>("Select");
  const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>({});
  const [keepOpen, setKeepOpen] = useState(true);

  const {
    selectedTeamMembers,
    setSelectedTeamMembers,
    groupName,
    setGroupName,
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    createGroup,
    isGroupLoading,
    removeInputField,
    setRemoveInputField,
    //selectedMenuItemSubDataId,
    setSelectedMenuItemSubDataId,
    selectedItem,
    setSelectedItem,
  } = useCreateTeamModal({
    handleClose,
    handleFetchTeamGroup,
    selectedGroup,
    teamMembers,
  });

  if (handleSelectedGroup) {
    handleSelectedGroup();
  }

  const SelectedImg = () => {
    return (
      <>
        <Box component="div" className="flex flex-row px-3">
          {" "}
          {selectedTeamMembers.length === 1 ? (
            <PFAvatarVisual
              className="rounded-full border border-solid border-textColor w-11 h-11"
              size={44}
              imageLink={selectedTeamMembers[0]?.image || DP}
            />
          ) : selectedTeamMembers.length >= 1 &&
            selectedTeamMembers.length <= 2 ? (
            selectedTeamMembers.map((member: any, index: number) => (
              <PFAvatarVisual
                key={index}
                className="rounded-full -ml-3 border border-solid border-textColor w-11 h-11"
                size={44}
                imageLink={member?.image || DP}
              />
            ))
          ) : (
            selectedTeamMembers
              .slice(0, 3)
              .map((member: any, index: number) => (
                <PFAvatarVisual
                  key={index}
                  className="rounded-full -ml-3 border border-solid border-textColor"
                  size={44}
                  imageLink={member?.image || DP}
                />
              ))
          )}
        </Box>
      </>
    );
  };

  return (
    <Box>
      <Box className="flex justify-between items-center">
        <Typography className="text-xl font-cormorant font-bold text-textColor mb-2">
          {headerText}
        </Typography>
        <CloseIcon onClick={handleClose} />
      </Box>
      <Typography className="text-sm text-textColorGray500 mb-3">
        Group your team members for easy control
      </Typography>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        action="submit"
        className="h-[350px] overflow-y-auto hide-scrollbar"
      >
        <PFTextField
          placeholder="Group name"
          className=""
          value={groupName}
          onChange={(e: any) => setGroupName(e.target.value)}
        />
        <Typography className=" text-sm text-textSecondaryGrey mt-3 mb-1">
          Add Team members
        </Typography>
        {removeInputField ? (
          <PFDropdown
            alignDialog={{ vertical: "center" }}
            triggerComponentClass="!mx-5 !rounded-xl !w-fit"
            triggerComponent={
              <div
                className={`${styles.noScrollBar} border border-solid border-slate-400 p-2 h-auto w-auto justify-center items-center rounded-xl flex flex-wrap gap-x-2 gap-y-2 overflow-y-scroll`}
              >
                {selectedTeamMembers && !!selectedTeamMembers?.length ? (
                  selectedTeamMembers.map((item: any, index: number) => (
                    <div
                      className="flex gap-2 justify-center items-center py-1 px-2 bg-badgeBg rounded-full w-fit h-fit"
                      key={item?.id || index}
                    >
                      <PFAvatarVisual
                        className="rounded-full border border-solid border-textColor"
                        size={20}
                        imageLink={item?.image || DP}
                      />
                      <label htmlFor={item} className="text-xs font-light">
                        {selectedGroup
                          ? item.name
                          : `${item?.invitee?.last_name || ""} ${
                              item?.invitee?.first_name || ""
                            }`}
                      </label>
                      <input
                        type="checkbox"
                        checked={isChecked[item.id]}
                        className="hidden"
                      />
                    </div>
                  ))
                ) : (
                  <div className="flex gap-2 justify-center items-center">
                    <span className="!text-xs">Add</span>
                    <div className="h-5 w-5 rounded-full flex justify-center items-center border border-slate-400 border-dashed">
                      <Plus />
                    </div>
                  </div>
                )}
              </div>
            }
            maxHeight={330}
            dialogWidth={402}
            itemClassName={`${styles.removePaddingSec}`}
            dialogBodyClassName={`${styles.noScrollBar}`}
            hasSearch
            keepOpen={keepOpen}
            onClose={() => {
              setKeepOpen(false);
              setIsChecked((prevState) => {
                const updatedState = Object.fromEntries(
                  Object.keys(prevState).map((key) => [key, false])
                );
                return updatedState;
              });
            }}
            handleClickOpen={() => {
              setKeepOpen(true);
            }}
            onSelect={(e) => {
              setKeepOpen(true);
            }}
            options={
              teamMembers && !!teamMembers?.length
                ? [
                    ...teamMembers.map((item: any) => ({
                      value: item.id,
                      name: item,
                      component: (
                        <div
                          id={String(item.id)}
                          className="flex justify-between items-center"
                          onClick={(e) => {
                            setKeepOpen(true);
                            const newItem: any = {
                              id: item.id,
                              name: `${item?.invitee?.first_name} ${item?.invitee?.last_name}`,
                              image: item?.invitee?.avatarUrl,
                              value: item,
                            };
                            const isInTheArray = (
                              selectedTeamMembers || []
                            ).some((element: any) => element.id === item.id);
                            isInTheArray
                              ? setSelectedTeamMembers(
                                  [
                                    ...(selectedTeamMembers &&
                                    !!selectedTeamMembers?.length
                                      ? selectedTeamMembers
                                      : []),
                                  ].filter((itemVal) => itemVal.id !== item.id)
                                )
                              : setSelectedTeamMembers([
                                  ...(selectedTeamMembers &&
                                  !!selectedTeamMembers?.length
                                    ? selectedTeamMembers
                                    : []),
                                  newItem,
                                ]);
                            setIsChecked(() => ({ [item.id]: !isInTheArray }));
                          }}
                        >
                          <div className="flex items-center gap-2">
                            {" "}
                            <PFAvatarVisual
                              className="rounded-full border border-solid border-textColor"
                              size={20}
                              imageLink={item?.invitee?.avatarUrl || DP}
                            />{" "}
                            {`${item.invitee?.first_name} ${item.invitee?.last_name}`}
                          </div>
                          <input
                            checked={
                              selectedTeamMembers &&
                              !!selectedTeamMembers.length
                                ? selectedTeamMembers
                                    .map((itemVal: any) => itemVal.id)
                                    .includes(item.id)
                                : false
                            }
                            type="checkbox"
                          />
                        </div>
                      ),
                    })),
                  ]
                : []
            }
          />
        ) : (
          <PFTextField
            readOnly
            defaultValue={""}
            onClick={() => {
              setRemoveInputField(!removeInputField);
            }}
            placeholder="Click to add member"
          />
        )}

        {removeInputField && (
          <Box
            className="flex gap-x-6 py-4 items-center"
            onClick={() => {
              setRemoveInputField(!removeInputField);
            }}
          >
            <Box>
              {" "}
              {selectedTeamMembers && !!selectedTeamMembers?.length && (
                <SelectedImg />
              )}{" "}
            </Box>
            <Typography className="text-xs text-textSecondaryGrey font-semibold">
              {selectedTeamMembers && !!selectedTeamMembers.length
                ? selectedTeamMembers.length
                : 0}{" "}
              members added
            </Typography>
          </Box>
        )}
        <div>
          <Typography className=" text-sm text-textSecondaryGrey mt-3 mb-1">
            Payment Type
          </Typography>
          <PFDropdown
            alignDialog={{ vertical: "top" }}
            triggerComponent={
              <PFTextField
                defaultValue={inputValues}
                readOnly
                endIcon={<KeyboardArrowDownIcon />}
                inputClasses="text-textColor text-base font-medium"
                className="mb-6 ml-2"
              />
            }
            dialogWidth={404}
            itemClassName={`${styles.removePaddingSec}`}
            options={[
              ...menuItemSubData.map((createGroupItem) => ({
                value: 1,
                name: "Active",
                component: (
                  <MenuItem
                    className="text-textColor text-xs font-medium"
                    key={createGroupItem.id}
                    value={createGroupItem.firstText}
                    onClick={() => {
                      setSelectedMenuItemSubDataId(createGroupItem.id);
                      setSelectedItem(
                        menuItemSubData.find(
                          (item) => item.id === createGroupItem.id
                        )
                      );
                      setInputValues(createGroupItem.firstText);
                    }}
                  >
                    {createGroupItem.firstText}
                  </MenuItem>
                ),
              })),
            ]}
          />

          {selectedItem &&
            selectedItem.splitMethodQAOptions.map(
              (createGroupSubItem, index) => (
                <RadioGroup
                  value={selectedSubValue}
                  key={createGroupSubItem.id}
                >
                  <Box className="mb-3">
                    <Box className="flex gap-4 items-center w-full">
                      <Box className="w-full">
                        {createGroupSubItem.input.radio ? (
                          <PFMenuItem
                            onClick={() =>
                              handleSoloPercentage(createGroupSubItem.id)
                            }
                            className="p-0"
                            menuItemClassName="rounded-lg border-solid border border-textColorGray500 h-8"
                            startItem={
                              <Box className="flex justify-between items-center">
                                <Typography className="text-sm font-normal text-textColor font-jost">
                                  {createGroupSubItem.text}
                                </Typography>
                                <Radio
                                  checked={
                                    selectedSubValue === createGroupSubItem.id
                                  }
                                  onChange={() =>
                                    handleSoloPercentage(createGroupSubItem.id)
                                  }
                                  checkedIcon={<Checkbox />}
                                  icon={
                                    <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                                  }
                                />
                              </Box>
                            }
                            startClassName="w-full"
                          />
                        ) : (
                          <PFTextField
                            defaultValue={createGroupSubItem.text}
                            readOnly
                            inputClasses="text-lg font-normal text-textColor font-jost"
                            className="rounded-xl text-lg border-textColorGray500"
                          />
                        )}
                      </Box>
                      {createGroupSubItem.input.input ? (
                        <Box className="w-72">
                          <PFTextField
                            endIcon={<Box className="text-xl">%</Box>}
                            type="number"
                            value={index === 0 ? firstValue : secondValue}
                            onChange={(e: any) => {
                              const value = Math.max(
                                0,
                                Math.min(
                                  100,
                                  parseInt(e.target.value || "0", 10)
                                )
                              );
                              if (index === 0) {
                                setFirstValue(value === 0 ? "" : value);
                                setSecondValue(value === 0 ? "" : 100 - value);
                              } else {
                                setSecondValue(value === 0 ? "" : value);
                                setFirstValue(value === 0 ? "" : 100 - value);
                              }
                            }}
                            onInput={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              e.target.value = e.target.value.slice(0, 2);
                            }}
                            className="rounded-xl border-textColorGray500"
                          />
                        </Box>
                      ) : null}
                    </Box>
                  </Box>
                </RadioGroup>
              )
            )}
          {/* <Typography className="text-base text-textSecondaryGrey font-semibold font-jost mt-3 mb-7 ">
            No member added
          </Typography> */}
        </div>

        <Box className="w-full sm:flex-col gap-1 sm:w-full sm:max-w-none flex justify-between ">
          <button
            onClick={handleClose}
            className="bg-transparent py-2 px-3 text-base font-semibold w-48 sm:w-full text-textColorGray500 rounded-full  border-solid border border-textColorGray500"
          >
            Cancel
          </button>{" "}
          <PFButton
            className=" py-2 px-3 text-base text-white w-48 sm:w-full font-semibold rounded-full bg-orange"
            onClick={createGroup}
            loading={isGroupLoading}
          >
            {buttonActionText}
          </PFButton>
        </Box>
      </form>
    </Box>
  );
};
