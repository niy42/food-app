import dynamic from "next/dynamic";

const DynamicCheckout = dynamic(() => import("./checkOutPage"), {
  ssr: false,
});

export default DynamicCheckout;
