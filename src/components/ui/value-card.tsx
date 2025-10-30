import { cn } from "@/lib/utils"
import { LucideIcon } from 'lucide-react';

export interface ValueCardProps {
  icon: LucideIcon
  title: string
  description: string
  className?: string
}

export function ValueCard({
  icon: Icon,
  title,
  description,
  className
}: ValueCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-lg border-t",
        "bg-gradient-to-b from-muted/50 to-muted/10",
        "p-4 text-start sm:p-6",
        "hover:from-muted/60 hover:to-muted/20",
        "max-w-[320px] sm:max-w-[320px]",
        "transition-colors duration-300",
        className
      )}
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary-light/10 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-black dark:text-white" />
      </div>
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  )
}
