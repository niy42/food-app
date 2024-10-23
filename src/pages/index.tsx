import { PFButton } from "@/components/PFButton";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFTextField } from "@/components/PFTextField/pfTextField";


export default function Home() {
  return (
    <div className="">
      <PFButton>Test Button</PFButton>
      <PFBadge badgeContent={4} color="secondary" customClass={true}>
        mail
      </PFBadge>
      <PFBadge customClass={true}>Fruits & veggies</PFBadge>
      <PFBadge isActive={true} customClass={true}>All Meals</PFBadge>
      <div className="bg-white">
      <PFTextField useInputAdorment={false}/>
      <PFTextField useInputAdorment={true} w="45" label="input password" inputType="password" textFieldSelectedType="formControl"/>
      <PFTextField inputType="email" textFieldSelectedType= "textField" />
      </div>
   
    </div>
  );
}
