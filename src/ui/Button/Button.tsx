import { Slot } from "@radix-ui/react-slot";
import { clsx } from "clsx";

import { buttonVariants } from "./ButtonConstants";
import type { ButtonProps } from "./ButtonTypes";

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={clsx(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button };
