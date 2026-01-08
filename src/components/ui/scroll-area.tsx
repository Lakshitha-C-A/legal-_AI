import * as React from "react"

// I'll stick to a simple div overflow for now to avoid complexity or install it.
// Wait, I listed "ScrollArea" in task.md.
// I will implement a custom simple ScrollArea without Radix to avoid dependency hell if I missed installing it.
// Actually, `npm install @radix-ui/react-scroll-area` is standard for shadcn.
// I will just use a standard div with overflow-auto and custom scrollbar styles for now.

import { cn } from "../../lib/utils"

const ScrollArea = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("relative overflow-auto scrollbar-thin scrollbar-thumb-secondary scrollbar-track-transparent", className)}
        {...props}
    >
        {children}
    </div>
))
ScrollArea.displayName = "ScrollArea"

export { ScrollArea }
