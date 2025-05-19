import BaseTempalte from "@/components/template/base";
import { userDummay } from "@/constans/data-dummy";
import React from "react";

export default function Home() {
  const findUser = userDummay.find((user) => user.id === 2);
  return (
    <div>
      <BaseTempalte data={findUser} />
    </div>
  );
}
