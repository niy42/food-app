import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFButton } from "@/components/PFButton";
import { PFCheckBox } from "@/components/PFCheckBox/pfCheckBox";
import { PFCountDown } from "@/components/PFCountDown";
import { PFDateRangePicker } from "@/components/PFDateRangePicker";
import { PFDropdown } from "@/components/PFDropdown";
import { PFIconButton } from "@/components/PFIconButton";
import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFMenuItem, PFMenuItemTwo } from "@/components/PFMenuItem/pfMenuItem";
import { PFOptionPicker } from "@/components/PFOptionPicker/pfOptionPicker";
import { PFOtpInput } from "@/components/PFOtpInput";
import { PFTable } from "@/components/PFTable";
import { PFTextArea } from "@/components/PFTextArea/pfTextArea";
import { PFTextField } from "@/components/PFTextField/pfTextField";

export default function Home() {
  const dropdownOptions = [
    {
      name: "Hi",
      value: "Hi",
    },
  ];
  return (
    <div>
      <PFButton>Test Button</PFButton>
      <PFOtpInput />
      <PFCountDown duration={600} />
      <PFIconButton>x</PFIconButton>
      <div className="bg-white">
        <PFTextField
        ></PFTextField>
      </div>
      <PFBadge isActive={true} defaultClass={true}>
        All meal
      </PFBadge>
      <PFBadge defaultClass={true}>fruits & veggies</PFBadge>
      <PFBadge defaultClass={true} badgeContent={4} color="primary">
        hambuger
      </PFBadge>
      <PFTextArea placeholder="Type in here…" minRows={4} />
      <div>
        <PFMenuItem />
        <PFMenuItemTwo />
        <PFCheckBox />
        <PFMealDetailsCard />
        <PFOptionPicker />
        <PFTable/>
        <div className="m-4 ml-8">
          <PFDropdown options={dropdownOptions} />
        </div>
      <PFDateRangePicker/>
      <PFAvatarVisual/>
      </div>
    </div>
  );
}
