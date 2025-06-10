// ** Import React
import React from "react";

// ** Import Constants
import { userDummay } from "@/constans/data-dummy";

// ** Import Templates
import Amazon from "./amazon/amazon-template";
import Nikahfix from "./nikahfix/nikahfix-template";
import Cindra from "./cindra/cindra-template";
interface BaseTemplateProps {
  data: (typeof userDummay)[number] | undefined;
}

const templateComponents: Record<string, React.ComponentType> = {
  Nikahfix,
  Amazon,
  Cindra,
};

export default function BaseTemplate({ data }: BaseTemplateProps) {
  if (!data) {
    return null;
  }
  const TemplateComponent = templateComponents[data.template];
  return <div>{TemplateComponent ? <TemplateComponent /> : null}</div>;
}
