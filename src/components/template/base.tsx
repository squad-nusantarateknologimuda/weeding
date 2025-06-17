// ** Import React
import React from "react";

// ** Import Constants

// ** Import Templates
import Amazon from "./amazon/amazon-template";
import Nikahfix from "./nikahfix/nikahfix-template";
import Cindra from "./cindra/cindra-template";

// ** Import Types
import { GuestResponse } from "@/types/nikahfix";

const templateComponents: Record<
  string,
  React.ComponentType<{ data: unknown; guest: GuestResponse[] }>
> = {
  Nikahfix: Nikahfix as React.ComponentType<{
    data: unknown;
    guest: GuestResponse[];
  }>,
  Amazon: Amazon as React.ComponentType<{
    data: unknown;
    guest: GuestResponse[];
  }>,
  Cindra: Cindra as React.ComponentType<{
    data: unknown;
    guest: GuestResponse[];
  }>,
};

export default function BaseTemplate({
  data,
  guest,
}: {
  data: { template: string };
  guest: GuestResponse[];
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
