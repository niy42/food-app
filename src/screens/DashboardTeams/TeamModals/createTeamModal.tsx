/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, MenuItem, Radio, RadioGroup, Typography } from "@mui/material";
import React, { useState } from "react";
import { menuItemSubData } from "../../PaymentType";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import CloseIcon from "@mui/icons-material/Close";
import { Dispatch, SetStateAction } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "./teamModal.module.css";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { SelectedImg } from "./inviteTeamModal";
import Checkbox from "@/assets/svg/Checkbox.svg";
import usePaymentType from "@/screens/PaymentType/hooks/usePaymentType";

interface NewItem {
  id: number;
  value: string;
}
interface CreateTeamModalProps {
  setActiveModalId: Dispatch<SetStateAction<any | null>>;
  setAnchorEl?: Dispatch<SetStateAction<HTMLElement | null>>;
  headerText: string;
  buttonActionText: string;
}
export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  setActiveModalId,
  setAnchorEl,
  headerText,
  buttonActionText,
}) => {
  const [selectedMenuItemSubDataId, setSelectedMenuItemSubDataId] = useState<
    number | null
  >(0);
  const [selectedInputArray, setSelectedInputArray] = useState<NewItem[]>([]);
  const [inputValues, setInputValues] = useState<string>("Select");
  const selectedItem = menuItemSubData.find(
    (item) => item.id === selectedMenuItemSubDataId
  );
  const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>({});
  const [keepOpen, setKeepOpen] = useState(true);
  const [removeInputField, setRemoveInputField] = useState(false);
  const {
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
  } = usePaymentType();
  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl ? setAnchorEl(null) : null;
  };
  const selectedValueArray = [
    "Andrew James",
    " Engineer",
    "test Runor",
    "Nathan ",
    "Promise ",
    " Operations",
    "Others",
  ];
  return (
    <Box className="">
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
      >
        <PFTextField placeholder="Group name" className="" />
        <Typography className=" text-sm text-textSecondaryGrey mt-3 mb-1">
          Add Team members
        </Typography>
        {removeInputField ? (
          <PFDropdown
            alignDialog={{ vertical: "center" }}
            triggerComponent={
              <div
                className={`${styles.noScrollBar} border border-solid border-slate-400 p-2 h-20 w-full rounded-lg flex flex-wrap gap-x-2 gap-y-2 overflow-y-scroll`}
              >
                {selectedInputArray.map((itemsArray, index) => (
                  <div className="flex gap-2 items-center py-1 px-2 bg-badgeBg rounded-full w-fit h-fit" key={index}>
                    <PFAvatarVisual
                      className="rounded-full border border-solid border-textColor"
                      size={20}
                      imageLink={TableAvatar}
                    />
                    <label
                      htmlFor={itemsArray.value}
                      className="text-sm font-light font-jost"
                    >
                      {itemsArray.value}
                    </label>
                    <input
                      type="text"
                      value={itemsArray.value}
                      className="hidden"
                    />
                  </div>
                ))}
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
            options={[
              ...selectedValueArray.map((arrayValue, index) => ({
                value: index,
                name: arrayValue,
                component: (
                  <div
                    id={String(index + 1)}
                    className="flex justify-between items-center"
                    onClick={(e) => {
                      setKeepOpen(true);
                      const newItem: NewItem = {
                        id: index + 1,
                        value: arrayValue,
                      };
                      const isInTheArray = selectedInputArray.some(
                        (element) => element.id === index + 1
                      );
                      isInTheArray
                        ? null
                        : setSelectedInputArray([
                            ...selectedInputArray,
                            newItem,
                          ]);
                      setIsChecked(() => ({ [index + 1]: true }));
                    }}
                  >
                    <div className="flex items-center gap-2">
                      {" "}
                      <PFAvatarVisual
                        className="rounded-full border border-solid border-textColor"
                        size={20}
                        imageLink={TableAvatar}
                      />{" "}
                      <span>{arrayValue}</span>
                    </div>
                    <input checked={isChecked[index + 1]} type="checkbox" />
                  </div>
                ),
              })),
            ]}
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

        {removeInputField ? (
          <Box
            className="flex gap-x-6 py-4 items-center"
            onClick={() => {
              setRemoveInputField(!removeInputField);
            }}
          >
            <Box>
              {" "}
              <SelectedImg />{" "}
            </Box>
            <Typography className="text-base text-textSecondaryGrey font-semibold font-jost">
              {selectedInputArray.length} members added
            </Typography>
          </Box>
        ) : (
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
                  className="mb-6"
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
                      className="text-textColor text-base font-medium"
                      key={createGroupItem.id}
                      value={createGroupItem.firstText}
                      onClick={() => {
                        setSelectedMenuItemSubDataId(createGroupItem.id);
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
              selectedItem.splitMethodQAOptions.map((createGroupSubItem, index) => (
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
                            value={
                              index === 0 ? firstValue : secondValue
                            }
                            onChange={(e: any) => {
                              const value = Math.max(
                                0,
                                Math.min(
                                  100,
                                  parseInt(e.target.value || "0", 10)
                                )
                              );
                              if (index === 0) {
                                setFirstValue(
                                  value === 0 ? "" : value
                                );
                                setSecondValue(
                                  value === 0 ? "" : 100 - value
                                );
                              } else {
                                setSecondValue(
                                  value === 0 ? "" : value
                                );
                                setFirstValue(
                                  value === 0 ? "" : 100 - value
                                );
                              }
                            }}
                            onInput={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              e.target.value = e.target.value.slice(
                                0,
                                2
                              );
                            }}
                            className="rounded-xl border-textColorGray500"
                          />
                        </Box>
                      ) : null}
                    </Box>
                  </Box>
                </RadioGroup>
              ))}
            <Typography className="text-base text-textSecondaryGrey font-semibold font-jost mt-3 mb-7 ">
              No member added
            </Typography>
          </div>
        )}

        <Box className="w-full flex justify-between ">
          <button
            onClick={handleClose}
            className="bg-transparent py-2 px-3 text-base font-semibold w-48 text-black rounded-full  border-solid border border-textColorGray500"
          >
            Cancel
          </button>{" "}
          <button className=" py-2 px-3 text-base text-white w-48 font-semibold rounded-full bg-orange">
            {buttonActionText}
          </button>
        </Box>
      </form>
    </Box>
  );
};
