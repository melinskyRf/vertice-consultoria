import { ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type AnimationType = 
  | "fade-up" 
  | "fade-down" 
  | "fade-left" 
  | "fade-right" 
  | "zoom-in" 
  | "zoom-out"
  | "flip-up"
  | "flip-left";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  as?: "div" | "section" | "article" | "span";
}

const animationStyles: Record<AnimationType, { hidden: string; visible: string }> = {
  "fade-up": {
    hidden: "opacity-0 translate-y-8",
    visible: "opacity-100 translate-y-0",
  },
  "fade-down": {
    hidden: "opacity-0 -translate-y-8",
    visible: "opacity-100 translate-y-0",
  },
  "fade-left": {
    hidden: "opacity-0 translate-x-8",
    visible: "opacity-100 translate-x-0",
  },
  "fade-right": {
    hidden: "opacity-0 -translate-x-8",
    visible: "opacity-100 translate-x-0",
  },
  "zoom-in": {
    hidden: "opacity-0 scale-90",
    visible: "opacity-100 scale-100",
  },
  "zoom-out": {
    hidden: "opacity-0 scale-110",
    visible: "opacity-100 scale-100",
  },
  "flip-up": {
    hidden: "opacity-0 rotateX-90",
    visible: "opacity-100 rotateX-0",
  },
  "flip-left": {
    hidden: "opacity-0 rotateY-90",
    visible: "opacity-100 rotateY-0",
  },
};

const AnimatedSection = forwardRef<HTMLElement, AnimatedSectionProps>(
  ({ 
    children, 
    className, 
    animation = "fade-up", 
    delay = 0,
    duration = 700,
    as = "div"
  }, forwardedRef) => {
    const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
    const Component = as;
    const style = animationStyles[animation];

    return (
      <Component
        ref={(node) => {
          // Handle both refs
          (ref as React.MutableRefObject<HTMLElement | null>).current = node;
          if (typeof forwardedRef === 'function') {
            forwardedRef(node);
          } else if (forwardedRef) {
            forwardedRef.current = node;
          }
        }}
        className={cn(
          "transition-all ease-out",
          isVisible ? style.visible : style.hidden,
          className
        )}
        style={{ 
          transitionDuration: `${duration}ms`,
          transitionDelay: `${delay}ms` 
        }}
      >
        {children}
      </Component>
    );
  }
);

AnimatedSection.displayName = "AnimatedSection";

export default AnimatedSection;
