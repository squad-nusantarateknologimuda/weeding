import React from "react";
import Netflix from "./netflix/netflix-template";
import { userDummay } from "@/constans/data-dummy";
import Amazon from "./amazon/amazon-template";
interface BaseTemplateProps {
  data: (typeof userDummay)[number] | undefined;
}

const templateComponents: Record<string, React.ComponentType> = {
  Netflix,
  Amazon,
};

export default function BaseTemplate({ data }: BaseTemplateProps) {
  if (!data) {
    return null;
  }
  const TemplateComponent = templateComponents[data.template];
  return <div>{TemplateComponent ? <TemplateComponent /> : null}</div>;
}
