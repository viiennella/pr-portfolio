"use client";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useRouteTransition } from "@/components/motion/RouteTransitionProvider";
type Props = Omit<
  ComponentProps<typeof Link>,
  "href" | "onClick" | "replace"
> & {
  href: string;
  replace?: boolean;
  onClick?: ComponentProps<typeof Link>["onClick"];
};
export function TransitionLink({
  href,
  replace,
  target,
  download,
  ...props
}: Props) {
  const { navigate } = useRouteTransition();
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    props.onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (
      target === "_blank" ||
      download ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    )
      return;
    event.preventDefault();
    navigate(href, replace);
  };
  return (
    <Link
      {...props}
      href={href}
      target={target}
      download={download}
      onClick={handleClick}
    />
  );
}
