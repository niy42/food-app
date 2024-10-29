import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { MultipleSelectInput } from "@/components/MultipleSelectInput";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFButton } from "@/components/PFButton";
import { PFCheckBox } from "@/components/PFCheckBox/pfCheckBox";
import { PFCountDown } from "@/components/PFCountDown";
import { PFDateRangePicker } from "@/components/PFDateRangePicker";
import { PFDropdown } from "@/components/PFDropdown";
import { PFIconButton } from "@/components/PFIconButton";
import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
// import { PFMenuItem, PFMenuItemTwo } from "@/components/PFMenuItem/pfMenuItem";
import { PFOptionPicker } from "@/components/PFOptionPicker/pfOptionPicker";
import { PFOtpInput } from "@/components/PFOtpInput";
import { PFTable } from "@/components/PFTable";
import { PFTextArea } from "@/components/PFTextArea/pfTextArea";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { TabBar } from "@/components/TabBar";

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
        {/* <PFMenuItem />
        <PFMenuItemTwo /> */}
        <PFCheckBox />
        <PFMealDetailsCard />
        <PFOptionPicker />
        <PFTable/>
        <div className="m-4 ml-8">
          <PFDropdown options={dropdownOptions} />
        </div>
      <PFDateRangePicker/>
      <PFAvatarVisual imageLink="https://s3-alpha-sig.figma.com/img/a8a0/e911/b0cba334ad370adc3ee52eb96cd08d84?Expires=1730678400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=pp50KtUilrjQy8LzscyFg57mjWyS4GwnU4ez9SPiwxAAvzsIJd1lSLssCsjK2wl8EIgEZLMLC7eBKEUC0NgPDk1wkWzXI8CCk2rdRPtSM1qIyftX5MzPwM4NVtyqXg9ZXyxqJi6BWo8Sl~3PzMLlzcH6~Y-ndx7UBuxseQjzhZicxnbzciKJ7leBwMhmhe8Ilr5CMUhF6NhbvQncwZPcfm62ZPi1UW52mESO7HGPBF52rl6s3ANDspw16X3iZ9p9jjsbN~NHeRJ5N2R6wCzl1GtXosMC6RkScw3p8iVX5LqMf0JIC3ubQg2Cc2qTQZGYJ6nbHjCLyvSILH4VSuYdKA__" size={60} className="rounded-full"/>
        <MultipleSelectInput />
        <TabBar />
      </div>
    </div>
  );
}
