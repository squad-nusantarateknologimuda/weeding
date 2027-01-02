// ** Import React
import React from "react";

// ** Import Constants

// ** Import Templates
import Nikahfix from "./nikahfix/nikahfix-template";
import Cindra from "./cindra/cindra-template";
import { Guest } from "@/types/guest.type";
import CreamFloral from "./cream-floral/cream-floral-template";
import MobileElegant from "./mobile-elegant/mobile-elegant-template";
import MoonlightElegance from "./moonlight-elegance/moonlight-elegance-template";
import AdatJawa from "./adat-jawa/adat-jawa-template";
import AdatSunda from "./adat-sunda/adat-sunda-template";
import BotanicalBlue from "./botanical-blue/botanical-blue-template";

// ** Import Types

const templateComponents: Record<
  string,
  React.ComponentType<{ data: unknown; guest: Guest[] }>
> = {
  Nikahfix: Nikahfix as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  Cindra: Cindra as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  CreamFloral: CreamFloral as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  MobileElegant: MobileElegant as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  MoonlightElegance: MoonlightElegance as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  AdatJawa: AdatJawa as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  AdatSunda: AdatSunda as React.ComponentType<{
    data: unknown;
    guest: Guest[];
  }>,
  BotanicalBlue: BotanicalBlue as React.ComponentType<{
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
