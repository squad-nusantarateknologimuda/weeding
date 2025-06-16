// ** Import React
import React from "react";

// ** Import Constants

// ** Import Templates
import Amazon from "./amazon/amazon-template";
import Nikahfix from "./nikahfix/nikahfix-template";
import Cindra from "./cindra/cindra-template";

const templateComponents: Record<
  string,
  React.ComponentType<{ data: unknown }>
> = {
  Nikahfix: Nikahfix as React.ComponentType<{ data: unknown }>,
  Amazon: Amazon as React.ComponentType<{ data: unknown }>,
  Cindra: Cindra as React.ComponentType<{ data: unknown }>,
};

export default function BaseTemplate({ data }: { data: { template: string } }) {
  if (!data) {
    return null;
  }
  const TemplateComponent =
    templateComponents[data.template as unknown as string];
  return (
    <div>{TemplateComponent ? <TemplateComponent data={data} /> : null}</div>
  );
}
