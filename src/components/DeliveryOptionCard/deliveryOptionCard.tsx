/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import CancelIcon from "@/assets/svg/cancelIcon.svg";
import { PFDropdown } from "../PFDropdown";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import { FC, useState } from "react";
import useUser from "@/utils/useUser";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";

interface DeliveryOptionCardProps {
  onRemoveRow?: () => void;
  onSelectDay?: (event: string) => void;
  onSelectDeliverySchedule?: (event: string) => void;
  selectedWeekDay: string;
  deliverySchedules: string;
  selectedDeliveries?: any[];
}

interface DropdownOption {
  value: string;
  name: string;
}

export const DeliveryOptionCard: FC<DeliveryOptionCardProps> = ({
  onRemoveRow,
  onSelectDay,
  selectedWeekDay,
  deliverySchedules,
  selectedDeliveries,
  onSelectDeliverySchedule,
}) => {
  const { isEmployee } = useUser();
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    dropdownType: "day" | "time" | null;
    options: DropdownOption[];
  }>({ isOpen: false, dropdownType: null, options: [] });

  const dayOptions: DropdownOption[] = isEmployee
    ? DAYS_OF_WEEK.filter((item) =>
        selectedDeliveries?.map((item) => item?.weekDay).includes(item?.value)
      )
    : DAYS_OF_WEEK;

  const timeOptions: DropdownOption[] = TIME_PERIODS;

  const renderModalContent = () => (
    <div className="flex flex-col gap-2 p-4">
      <Typography className="!text-sm !font-bold !font-cormorant mb-2">
        {(modalState.dropdownType === "day" && "Select Day") ||
          (modalState.dropdownType === "time" && "Select Delivery Time")}
      </Typography>
      {modalState.options.length ? (
        modalState.options.map((item, index) => (
          <button
            key={`${item.value}-${index}`}
            className="text-start text-textColorGray900 text-sm font-medium p-2 hover:bg-gray-100 flex items-center justify-between"
            onClick={() => {
              if (modalState.dropdownType === "day") {
                onSelectDay?.(item.value);
              } else {
                onSelectDeliverySchedule?.(item.value);
              }
              setModalState({ isOpen: false, dropdownType: null, options: [] });
            }}
            role="option"
            aria-selected={
              modalState.dropdownType === "day"
                ? selectedWeekDay === item.value
                : deliverySchedules === item.value
            }
          >
            <span>{item.name}</span>
          </button>
        ))
      ) : (
        <div />
      )}
    </div>
  );

  return (
    <Box className="flex items-center gap-4">
      <Box className="flex-1">
        {/* Desktop: PFDropdown */}
        <div className="sm:hidden">
          <PFDropdown
            isForm
            keepOpen
            options={dayOptions ?? []}
            dialogWidth={200}
            textFieldProps={{
              value: selectedWeekDay,
              placeholder: "Select Day",
            }}
            itemClassName="!py-1"
            onSelect={onSelectDay}
            itemTextClassName="text-sm"
          />
        </div>
        {/* Mobile: PFTextField + PFModal */}
        <div className="hidden sm:block">
          <PFTextField
            value={selectedWeekDay}
            readOnly
            inputClasses="!text-sm !text-textColor !font-medium"
            className="w-full"
            placeholder="Select Day"
            onClick={() => {
              setModalState({
                isOpen: true,
                dropdownType: "day",
                options: dayOptions,
              });
            }}
          />
        </div>
      </Box>
      <Box className="flex-1">
        {/* Desktop: PFDropdown */}
        <div className="sm:hidden">
          <PFDropdown
            isForm
            options={timeOptions}
            dialogWidth={250}
            textFieldProps={{
              placeholder: "Select Delivery Time",
              className: "!w-44",
            }}
            itemClassName="!py-1"
            value={deliverySchedules}
            onSelect={onSelectDeliverySchedule}
            itemTextClassName="text-sm"
          />
        </div>
        {/* Mobile: PFTextField + PFModal */}
        <div className="hidden sm:block">
          <PFTextField
            value={deliverySchedules}
            readOnly
            inputClasses="!text-sm !text-textColor !font-medium"
            className="w-full"
            placeholder="Select Delivery Time"
            onClick={() => {
              setModalState({
                isOpen: true,
                dropdownType: "time",
                options: timeOptions,
              });
            }}
          />
        </div>
      </Box>
      <CancelIcon onClick={onRemoveRow} />
      <PFModal
        isOpen={modalState.isOpen}
        onClose={() =>
          setModalState({ isOpen: false, dropdownType: null, options: [] })
        }
        height="30vh"
        width="100%"
        radius="16px 16px 0 0"
        modalStyle={{ padding: 0 }}
      >
        {renderModalContent()}
      </PFModal>
    </Box>
  );
};
