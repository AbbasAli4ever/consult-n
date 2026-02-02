import * as React from "react";
import { cn } from "../../lib/utils";

export interface ContactInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const ContactInput = React.forwardRef<HTMLInputElement, ContactInputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-md border border-white bg-transparent px-4 py-3",
          "[font-family:'Jost',Helvetica] font-normal text-base tracking-[-0.16px] text-white",
          "placeholder:text-white placeholder:text-base placeholder:opacity-50 placeholder:[font-family:'Jost',Helvetica] placeholder:font-normal",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-0",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
ContactInput.displayName = "ContactInput";

export { ContactInput };
