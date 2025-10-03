import clsx from "clsx";

import type { InputProps } from "./InputTypes";

function Input({ startIcon, className, type, ...props }: InputProps) {
  return (
    <div className="relative flex items-center">
      {startIcon && (
        <div className="absolute top-[10px] flex justify-center items-center left-3 pointer-events-none text-gray-400">
          {startIcon}
        </div>
      )}
      <input
        type={type}
        data-slot="input"
        className={clsx(
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[0.5px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          "border-[#00000080]",
          "focus:border-[#1677FF]",
          startIcon ? "pl-9" : "pl-3",
          className
        )}
        {...props}
      />
    </div>
  );
}

export { Input };
