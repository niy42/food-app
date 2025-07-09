/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFButton } from "@/components/PFButton";
import { Box, Radio, RadioGroup, Typography } from "@mui/material";
import DesktopCardComponent, {
  MobileCardComponent,
} from "./PaymentCardComponents/PaymentCardComponents";
import useSettingSubscription from "./hooks/useSettingSubscription";
import { PFModal } from "@/components/PFModal";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Checkbox from "@/assets/svg/Checkbox.svg";
import CloseIcon from "@/assets/svg/x-cancel.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { menuItemSubData } from "../PaymentType";

const SettingSubscription = () => {
  const {
    selectedValue,
    setSelectedValue,
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    handlePayment,
    closePaymentModal,
    openPaymentModal,
    isPaymentModalOpen,
    selectedGroupPlan,
    handleGroupPayment,
    openGroupPaymentModal,
    isLoading,
  } = useSettingSubscription();
  console.log("menuItemSubdata: ", menuItemSubData);

  return (
    <>
      <DesktopCardComponent
        openPaymentModal={openPaymentModal}
        openGroupPaymentModal={openGroupPaymentModal}
      />
      <MobileCardComponent
        openPaymentModal={openPaymentModal}
        openGroupPaymentModal={openGroupPaymentModal}
      />
      <PFModal isOpen={isPaymentModalOpen} onClose={closePaymentModal}>
        <div className="flex flex-col gap-y-4">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-y-1">
              <Typography className="!font-cormorant font-bold">
                {!selectedGroupPlan
                  ? "Edit payment type"
                  : "Group payment type"}
              </Typography>
              <Typography className="text-xs text-textColorGray500">
                {!selectedGroupPlan
                  ? "Change the payment type of your team"
                  : "Change the payment type of a team group"}
              </Typography>
            </div>
            <CloseIcon onClick={closePaymentModal} className="cursor-pointer" />
          </div>
          <form className="flex flex-col gap-y-9">
            <RadioGroup value={selectedValue} className="flex flex-col gap-y-2">
              {menuItemSubData.map((item: any) => (
                <PFMenuItem
                  onClick={() => setSelectedValue(item.id)}
                  key={item.id}
                  className="p-0"
                  menuItemClassName="flex flex-col gap-y-[6px] text-textColor w-full rounded-lg p-3 pr-1 border-solid border border-otpBorder"
                  startClassName="w-full"
                  startItem={
                    <Box className="flex justify-between items-center w-full ">
                      <Typography className="font-semibold text-textColor">
                        {item.firstText}
                      </Typography>
                      <Radio
                        checked={selectedValue === item.id}
                        onChange={() => setSelectedValue(item.id)}
                        checkedIcon={<Checkbox />}
                        icon={
                          <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                        }
                      />
                    </Box>
                  }
                  centerItem={
                    <Box className="pr-6">
                      <Typography className="text-textColorGray500  text-xs font-medium">
                        {item.secondText}
                      </Typography>
                    </Box>
                  }
                  centerClassName="w-full"
                  endItem={
                    selectedValue === item.id ? (
                      <Box>
                        <Typography className="font-medium text-textColor mt-3 text-sm mb-2 pr-6">
                          {item.splitMethodQA}
                        </Typography>
                        <Box className="pr-6">
                          {item.splitMethodQAOptions?.map(
                            (item: any, index: number) => (
                              <RadioGroup key={item.id}>
                                <Box key={item.id} className="mb-3">
                                  <Box className="flex gap-4 items-center w-full">
                                    <Box
                                      className={item.id === 0 ? "" : "w-full"}
                                    >
                                      {item.input.radio ? (
                                        <PFMenuItem
                                          onClick={() =>
                                            handleSoloPercentage(item.id)
                                          }
                                          className="p-0"
                                          menuItemClassName="pr-1 rounded-lg border-solid border border-textColorGray500 text-sm"
                                          startItem={
                                            <Box className="flex justify-between items-center h-6">
                                              <Typography className="text-sm font-normal text-textColor font-jost">
                                                {item.text}
                                              </Typography>
                                              <Radio
                                                checked={
                                                  selectedSubValue === item.id
                                                }
                                                onChange={() =>
                                                  handleSoloPercentage(item.id)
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
                                          defaultValue={item.text}
                                          readOnly
                                          inputClasses="text-sm font-normal text-textColor"
                                          className="rounded-xl text-sm  border-textColorGray500 basis-[60%]"
                                        />
                                      )}
                                    </Box>
                                    {item.input.input ? (
                                      <Box className="basis-[40%]">
                                        <PFTextField
                                          endIcon="%"
                                          type="number"
                                          className="rounded-xl border-textColorGray500 text-sm"
                                          value={
                                            index === 0
                                              ? firstValue
                                              : secondValue
                                          }
                                          onChange={(e: any) => {
                                            const value = Math.max(
                                              0,
                                              Math.min(
                                                100,
                                                parseInt(
                                                  e.target.value || "0",
                                                  10
                                                )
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
                                            e.target.value =
                                              e.target.value.slice(0, 2);
                                          }}
                                        />
                                      </Box>
                                    ) : null}
                                  </Box>
                                </Box>
                              </RadioGroup>
                            )
                          )}
                        </Box>
                      </Box>
                    ) : null
                  }
                  endClassName="w-full"
                />
              ))}
            </RadioGroup>
            <div className="sm:flex-col w-full sm:gap-y-3 flex flex-row gap-x-5">
              <PFButton
                variant="outlined"
                className="w-full text-base text-textSecondaryGrey font-semibold bg-transparent border border-otpBorder border-solid"
                onClick={closePaymentModal}
              >
                Cancel
              </PFButton>
              <PFButton
                className="w-full text-base font-semibold"
                loading={isLoading}
                onClick={() =>
                  !selectedGroupPlan ? handlePayment() : handleGroupPayment()
                }
              >
                Save changes
              </PFButton>
            </div>
          </form>
        </div>
      </PFModal>
    </>
  );
};

export default SettingSubscription;
