import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "main" | "footer" | "header";
  id?: string;
};

export function Container({
  children,
  className,
  as: Comp = "div",
  id,
}: ContainerProps) {
  return (
    <Comp
      id={id}
      className={cn(
        "mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-12",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
