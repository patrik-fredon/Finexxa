import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export const Container = ({
  children,
  className,
}: ContainerProps) => {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-10", className)}>
      {children}
    </div>
  );
};
