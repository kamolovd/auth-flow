import * as React from "react";

export const SvgIconWrapper = (
  children: React.ReactNode,
  displayName: string
) => {
  const Component = React.forwardRef<
    SVGSVGElement,
    React.SVGProps<SVGSVGElement> & { size?: number }
  >(({ size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  ));

  Component.displayName = `${displayName}Icon`;

  return Component;
};
