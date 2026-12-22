import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "main" | "footer" | "header";
  id?: string;
};

/**
 * Full-screen fluid editorial container aligned to a single site-wide rail.
 * Keeps consistent architectural side margins from mobile through ultrawide
 * instead of boxing content into a narrow centered column.
 */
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
        "mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
