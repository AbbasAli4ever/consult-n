import * as React from "react";
import { cn } from "../../lib/utils";

export interface ContactTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const ContactTextarea = React.forwardRef<
  HTMLTextAreaElement,
  ContactTextareaProps
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[106px] w-full rounded-md border border-white bg-transparent px-4 py-3",
        "[font-family:'Jost',Helvetica] font-normal text-base tracking-[-0.16px] text-white",
        "placeholder:text-white placeholder:text-base placeholder:opacity-50 placeholder:[font-family:'Jost',Helvetica] placeholder:font-normal",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-0",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "resize-none",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
ContactTextarea.displayName = "ContactTextarea";

export { ContactTextarea };
