import { cn } from '../../lib/utils';

export const OrnamentalDivider = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center justify-center gap-4 my-8", className)}>
      <div className="h-[1px] w-12 bg-gold/30" />
      <div className="w-2 h-2 rotate-45 border border-gold" />
      <div className="h-[1px] w-12 bg-gold/30" />
    </div>
  );
};
