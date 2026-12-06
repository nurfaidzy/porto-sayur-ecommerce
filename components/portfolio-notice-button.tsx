"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { usePortfolioNotice } from "@/components/portfolio-notice";

type Props = Omit<ComponentProps<typeof Button>, "onClick">;

export function PortfolioNoticeButton(props: Props) {
  const { openNotice } = usePortfolioNotice();
  return <Button type="button" {...props} onClick={openNotice} />;
}
