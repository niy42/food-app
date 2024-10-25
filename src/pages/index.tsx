import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFButton } from "@/components/PFButton";
import { PFCheckBox } from "@/components/PFCheckBox/pfCheckBox";
import { PFCountDown } from "@/components/PFCountDown";
import { PFDropdown } from "@/components/PFDropdown";
import { PFIconButton } from "@/components/PFIconButton";
import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFMenuItem, PFMenuItemTwo } from "@/components/PFMenuItem/pfMenuItem";
import { PFOptionPicker } from "@/components/PFOptionPicker/pfOptionPicker";
import { PFOtpInput } from "@/components/PFOtpInput";
import { PFTextArea } from "@/components/PFTextArea/pfTextArea";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EmailIcon from "@mui/icons-material/Email";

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
          svg={AccountCircleIcon}
          variant="filled"
          placeholder="Username"
          textFieldSelectedType="textField"
          label="Username"
          w="45"
          useInputAdorment={false}
        ></PFTextField>
        <PFTextField
          svg={EmailIcon}
          placeholder="input your email"
          inputType="email"
          textFieldSelectedType="formControl"
          label="Email"
          w="45"
          useInputAdorment={true}
        ></PFTextField>
        <PFTextField
          placeholder="input your password"
          inputType="password"
          textFieldSelectedType="formControl"
          label="Password"
          w="45"
          useInputAdorment={true}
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
        <div className="m-4 ml-8">
          <PFDropdown options={dropdownOptions} />
        </div>
      </div>
    </div>
  );
}
