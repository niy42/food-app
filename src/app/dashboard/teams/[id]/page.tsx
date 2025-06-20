import MemberDetails from "@/screens/MemberDetails/memberDetails";
import React from "react";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;
  return <MemberDetails id={id} />;
};

export default Page;
