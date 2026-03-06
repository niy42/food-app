/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import {
  Box,
  MenuItem,
  Radio,
  RadioGroup,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useState, useMemo } from "react";
import { menuItemSubData } from "../../PaymentType";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import CloseIcon from "@mui/icons-material/Close";
import { PFDropdown } from "@/components/PFDropdown";
import { PFModal } from "@/components/PFModal";
import styles from "./teamModal.module.css";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import Checkbox from "@/assets/svg/Checkbox.svg";
import Plus from "@/assets/svg/plus.svg";
import useCreateTeamModal from "./hooks/useCreateTeamModal";
import { PFButton } from "@/components/PFButton";
import DP from "@/assets/image/user-default.png";
// import { Group } from "@/components/PFCustomTable/useCustomTableActions";
import { useToast } from "@/utils/useToast";
import { GroupType } from "../dashboardTeams";
import { TeamMember } from "@/types/local.types";

// interface TeamMember {
//   id: number;
//   invitee?: {
//     first_name?: string;
//     last_name?: string;
//     avatarUrl?: string;
//   };
//   accepted?: boolean;
//   name?: string;
//   image?: string;
//   email?: string;
// }

interface CreateTeamModalProps {
  headerText: string;
  buttonActionText: string;
  teamMembers?: TeamMember[];
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
  handleSelectedGroup?: () => void;
  selectedGroup?: GroupType | null;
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [inputValues, setInputValues] = useState<string>("Select");
  const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>({});
  const [keepOpen, setKeepOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const { errorToast } = useToast();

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
    setSelectedMenuItemSubDataId,
    selectedItem,
    setSelectedItem,
  } = useCreateTeamModal({
    handleClose,
    handleFetchTeamGroup,
    teamMembers,
    selectedGroup,
  });
  if (handleSelectedGroup) {
    handleSelectedGroup();
  }

  const SelectedImg: () => React.ReactNode = () => (
    <Box component="div" className="flex flex-row px-3">
      {selectedTeamMembers?.length === 1 ? (
        <PFAvatarVisual
          className="rounded-full border border-solid border-textColor w-8 h-8"
          size={44}
          imageLink={selectedTeamMembers[0]?.image || DP}
        />
      ) : selectedTeamMembers.length >= 2 && selectedTeamMembers.length <= 2 ? (
        selectedTeamMembers.map((member: TeamMember, index: number) => (
          <PFAvatarVisual
            key={index}
            className="rounded-full -ml-3 border border-solid border-textColor w-8 h-8"
            size={44}
            imageLink={member?.image || member?.invitee?.avatarUrl || DP}
          />
        ))
      ) : (
        selectedTeamMembers
          .slice(0, 3)
          .map((member: TeamMember, index: number) => (
            <PFAvatarVisual
              key={index}
              className="rounded-full -ml-3 border border-solid border-textColor"
              size={44}
              imageLink={member?.image || member?.invitee?.avatarUrl || DP}
            />
          ))
      )}
    </Box>
  );

  const renderTriggerContent = () => (
    <div
      className={`${
        styles.noScrollBar
      } border border-solid border-slate-400 p-2 h-auto justify-start items-start rounded-xl flex flex-wrap gap-x-2 gap-y-2 overflow-y-scroll ${
        selectedTeamMembers?.length ? " w-full" : " w-auto"
      }`}
    >
      {selectedTeamMembers?.length ? (
        selectedTeamMembers?.map((item: TeamMember, index: number) => (
          <div
            className="flex gap-2 items-center py-1 px-2 bg-badgeBg rounded-full "
            key={item?.id || index}
          >
            <PFAvatarVisual
              className="rounded-full border border-solid border-textColor min-w-4 h-4 w-4"
              size={15}
              imageLink={item?.image || item?.invitee?.avatarUrl || DP}
            />
            <Typography className="!text-xs !font-light !text-textColor">
              {`${item?.name}`}
            </Typography>
            <input
              type="checkbox"
              id={`member-${item.id}`}
              checked={isChecked[item.id]}
              className="hidden"
              disabled
              readOnly
            />
          </div>
        ))
      ) : (
        <div className="flex gap-2 justify-center items-center">
          <span className="!text-xs">Add</span>
          <div className="h-4 w-4 rounded-full flex justify-center items-center border border-slate-400 border-dashed">
            <Plus />
          </div>
        </div>
      )}
    </div>
  );

  const filteredTeamMembers = useMemo(() => {
    if (!searchQuery)
      return (
        teamMembers?.filter((item: TeamMember) => item?.accepted === true) || []
      );
    return (
      teamMembers?.filter((item: TeamMember) =>
        item?.invitee === null
          ? `${item?.email || ""}`
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          : `${item.invitee?.first_name || ""} ${item.invitee?.last_name || ""}`
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
      ) || []
    );
  }, [teamMembers, searchQuery]);

  const renderOptionsContent = () => (
    <div className="flex flex-col gap-2 p-4">
      <input
        type="text"
        placeholder="Search team members..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full p-2 mb-4 border border-slate-300 rounded-lg"
      />
      {filteredTeamMembers.length ? (
        filteredTeamMembers.map((item: TeamMember) => (
          <div
            id={`member-option-${item.id}`}
            className="flex justify-between items-center p-2 hover:bg-gray-100 cursor-pointer"
            key={item.id}
            onClick={() => {
              if (
                !item?.invitee?.group?.is_default &&
                item?.invitee?.group?.name !== "others"
              ) {
                return errorToast(
                  `Oops! ${item?.invitee?.first_name} ${item?.invitee?.last_name} is already in ${item?.invitee?.group?.name} group`
                );
              }
              const newItem: TeamMember = {
                id: item.id,
                name: `${item?.invitee?.first_name} ${item?.invitee?.last_name}`,
                image: item?.invitee?.avatarUrl,
              };
              const isInTheArray = selectedTeamMembers.some(
                (element: unknown) => (element as TeamMember).id === item.id
              );
              setSelectedTeamMembers(
                isInTheArray
                  ? selectedTeamMembers.filter(
                      (itemVal: unknown) =>
                        (itemVal as TeamMember).id !== item.id
                    )
                  : [...selectedTeamMembers, newItem]
              );
              setIsChecked((prev) => ({ ...prev, [item.id]: !isInTheArray }));
              if (!isMobile) setKeepOpen(true);
            }}
          >
            <div className="flex items-center gap-2">
              <PFAvatarVisual
                className="rounded-full border border-solid border-textColor"
                size={20}
                imageLink={item?.invitee?.avatarUrl || DP}
              />
              {`${item.invitee?.first_name || "uninvited user"} ${
                item.invitee?.last_name || ""
              }`}
            </div>
            <input
              type="checkbox"
              id={`member-option-${item.id}`}
              checked={selectedTeamMembers.some(
                (itemVal: unknown) => (itemVal as TeamMember).id === item.id
              )}
              disabled={!item?.invitee?.group?.is_default}
              readOnly
            />
          </div>
        ))
      ) : (
        <div>No team members found</div>
      )}
    </div>
  );

  const renderPaymentTriggerContent = () => (
    <PFTextField
      value={inputValues}
      readOnly
      inputClasses="text-textColor text-base font-medium"
      className="mb-6"
      placeholder="Select Payment Type"
      onClick={() => setPaymentModalOpen(true)}
    />
  );

  const renderPaymentOptionsContent = () => (
    <div className="flex flex-col gap-2 p-4">
      {menuItemSubData.length ? (
        menuItemSubData.map((createGroupItem) => (
          <MenuItem
            className="text-textColor text-xs font-medium p-2 hover:bg-gray-100"
            key={createGroupItem.id}
            value={createGroupItem.firstText}
            onClick={() => {
              setSelectedMenuItemSubDataId(createGroupItem.id);
              setSelectedItem(
                menuItemSubData.find((item) => item.id === createGroupItem.id)
              );
              setInputValues(createGroupItem.firstText);
              setPaymentModalOpen(false);
            }}
          >
            {createGroupItem.firstText}
          </MenuItem>
        ))
      ) : (
        <div>No payment types available</div>
      )}
    </div>
  );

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
        className="overflow-y-auto hide-scrollbar"
      >
        <PFTextField
          placeholder="Group name"
          className=""
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />
        <Typography className="text-sm text-textSecondaryGrey mt-3 mb-1">
          Add Team members
        </Typography>
        {removeInputField ? (
          isMobile ? (
            <>
              <Box
                className="cursor-pointer w-full"
                onClick={() => setKeepOpen(true)}
              >
                {renderTriggerContent()}
              </Box>
              <PFModal
                isOpen={keepOpen}
                onClose={() => {
                  setKeepOpen(false);
                  setIsChecked((prev) =>
                    Object.fromEntries(
                      Object.keys(prev).map((key) => [key, false])
                    )
                  );
                }}
                maxHeight="80vh"
                width="100%"
                radius="16px 16px 0 0"
                modalStyle={{ padding: 0 }}
              >
                {renderOptionsContent()}
              </PFModal>
            </>
          ) : (
            <PFDropdown
              alignDialog={{ vertical: "center" }}
              triggerComponentClass="px-2 !rounded-xl !w-full !justify-start"
              triggerComponent={renderTriggerContent()}
              maxHeight={330}
              dialogWidth={402}
              itemClassName={`${styles.removePaddingSec}`}
              dialogBodyClassName={`${styles.noScrollBar}`}
              hasSearch
              keepOpen={keepOpen}
              onClose={() => {
                setKeepOpen(false);
                setIsChecked((prev) =>
                  Object.fromEntries(
                    Object.keys(prev).map((key) => [key, false])
                  )
                );
              }}
              handleClickOpen={() => setKeepOpen(true)}
              onSelect={() => setKeepOpen(true)}
              options={
                teamMembers?.length
                  ? teamMembers
                      .filter((item: TeamMember) => item?.invitee !== null)
                      .map((item: TeamMember) => ({
                        value: item.id,
                        name: `${item?.invitee?.first_name || ""} ${
                          item?.invitee?.last_name || ""
                        }`,
                        component: (
                          <div
                            id={`member-option-${item.id}`}
                            className="flex justify-between items-center"
                            onClick={() => {
                              if (
                                !item?.invitee?.group?.is_default &&
                                item?.invitee?.group?.name !== "others"
                              ) {
                                return errorToast(
                                  `Oops! ${item?.invitee?.first_name} ${item?.invitee?.last_name} is already in ${item?.invitee?.group?.name} group`
                                );
                              }
                              const newItem: TeamMember = {
                                id: item.id,
                                name: `${item?.invitee?.first_name} ${item?.invitee?.last_name}`,
                                image: item?.invitee?.avatarUrl,
                              };
                              const isInTheArray = selectedTeamMembers.some(
                                (element: TeamMember) => element.id === item.id
                              );
                              setSelectedTeamMembers(
                                isInTheArray
                                  ? selectedTeamMembers.filter(
                                      (itemVal: TeamMember) =>
                                        itemVal.id !== item.id
                                    )
                                  : [...selectedTeamMembers, newItem]
                              );
                              setIsChecked((prev) => ({
                                ...prev,
                                [item.id]: !isInTheArray,
                              }));
                              setKeepOpen(true);
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <PFAvatarVisual
                                className="rounded-full border border-solid border-textColor"
                                size={20}
                                imageLink={item?.invitee?.avatarUrl || DP}
                              />
                              {`${item.invitee?.first_name || ""} ${
                                item.invitee?.last_name || ""
                              }`}
                            </div>
                            <input
                              type="checkbox"
                              id={`member-option-${item.id}`}
                              checked={selectedTeamMembers.some(
                                (itemVal: unknown) =>
                                  (itemVal as TeamMember)?.id === item.id
                              )}
                              disabled={!item?.invitee?.group?.is_default}
                              readOnly
                            />
                          </div>
                        ),
                      }))
                  : []
              }
            />
          )
        ) : (
          <PFTextField
            readOnly
            defaultValue=""
            onClick={() => {
              setRemoveInputField(true);
              setKeepOpen(true);
            }}
            placeholder="Click to add member"
          />
        )}

        {removeInputField && (
          <Box
            className="flex gap-x-3 py-4 items-center"
            onClick={() => {
              setRemoveInputField(false);
              setKeepOpen(false);
            }}
          >
            <Box>{selectedTeamMembers?.length > 0 && <SelectedImg />}</Box>
            <Typography className="text-xs text-textSecondaryGrey font-semibold">
              {selectedTeamMembers?.length || 0} members added
            </Typography>
          </Box>
        )}
        <div>
          <Typography className="text-sm text-textSecondaryGrey mt-3 mb-1">
            Payment Type
          </Typography>
          {isMobile ? (
            <>
              <Box
                className="cursor-pointer"
                onClick={() => setPaymentModalOpen(true)}
              >
                {renderPaymentTriggerContent()}
              </Box>
              <PFModal
                isOpen={paymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                height="50vh"
                width="100%"
                radius="16px 16px 0 0"
                modalStyle={{ padding: 0 }}
              >
                {renderPaymentOptionsContent()}
              </PFModal>
            </>
          ) : (
            <PFDropdown
              alignDialog={{ vertical: "top" }}
              isForm
              textFieldProps={{
                defaultValue: inputValues,
                inputClasses: "text-textColor text-base font-medium",
                className: "mb-6",
              }}
              dialogWidth={404}
              itemClassName={`${styles.removePaddingSec}`}
              options={menuItemSubData.map((createGroupItem) => ({
                value: createGroupItem?.id,
                name: createGroupItem?.firstText,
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
              }))}
            />
          )}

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
                            onChange={(e) => {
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
                                setSecondValue(value === 0 ? "" : 100 - value);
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
        </div>

        <Box className="w-full sm:flex-col gap-1 sm:w-full sm:max-w-none flex justify-between">
          <button
            onClick={handleClose}
            className="bg-transparent py-2 px-3 text-base font-semibold w-48 sm:w-full text-textColorGray500 rounded-full border-solid border border-textColorGray500"
          >
            Cancel
          </button>
          <PFButton
            className="py-2 px-3 text-base text-white w-48 sm:w-full font-semibold rounded-full bg-orange"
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
