// ** Import React
import React from "react";

// ** Import Constants

// ** Import Templates
import Amazon from "./amazon/amazon-template";
import Nikahfix from "./nikahfix/nikahfix-template";
import Cindra from "./cindra/cindra-template";
import { Guest } from "@/types/guest.type";

// ** Import Types

const templateComponents: Record<
  string,
  React.ComponentType<{ data: unknown; guest: Guest[] }>
> = {
  Nikahfix: Nikahfix as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  Amazon: Amazon as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  Cindra: Cindra as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
};

export default function BaseTemplate({
  data,
  guest,
}: {
  data: { template: string };
  guest: Guest[];
}) {
  if (!data) {
    return null;
  }
  const TemplateComponent =
    templateComponents[data.template as unknown as string];
  return (
    <div>
      {TemplateComponent ? (
        <TemplateComponent data={data} guest={guest} />
      ) : null}
    </div>
  );
}
