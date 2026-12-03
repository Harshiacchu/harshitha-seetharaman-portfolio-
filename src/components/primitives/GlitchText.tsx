import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  active?: boolean;
};

/** RGB-split glitch on hover (or when `active`). Pure CSS — see `.glitch` in styles.css. */
export function GlitchText({ text, as: Tag = "span", className, active }: Props) {
  return (
    <Tag className={cn("glitch", className)} data-text={text} data-active={active}>
      {text}
    </Tag>
  );
}
