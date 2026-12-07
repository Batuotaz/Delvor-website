"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: `#${string}` };

export default function HomeSectionLink({ href, ...props }: Props) {
  const pathname = usePathname();
  return <Link {...props} href={pathname === "/" ? href : `/${href}`} />;
}
