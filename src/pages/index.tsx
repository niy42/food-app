import { PFButton } from "@/components/PFButton";
import { PFCountDown } from "@/components/PFCountDown";
import { PFIconButton } from "@/components/PFIconButton";
import { PFOtpInput } from "@/components/PFOtpInput";

export default function Home() {
  return (
    <div className="">
      <PFButton>Test Button</PFButton>
      <PFOtpInput />
      <PFCountDown duration={600} />
      <PFIconButton>x</PFIconButton>
    </div>
  );
}
