import { RefObject, useEffect } from "react";
import useEventCallback from "@/hooks/useEventCallback/useEventCallback";

/**
 * Options for the useScrollIntoView hook
 */
export interface UseScrollIntoViewOptions extends ScrollIntoViewOptions {
  /**
   * Scrolls each time it turns true. Keep it false until the data that sizes the page is loaded
   * @default true
   */
  enabled?: boolean;
}

/**
 * Scrolls an element into view each time `enabled` turns true: on mount by default, or once a condition holds.
 *
 * `enabled` is where the caller says the page is ready: an element scrolled to while what stands above it is still
 * loading ends up out of view again once the page grows, or does not move at all when the page is still too short
 * to scroll.
 * @param ref
 * @param options
 */
const useScrollIntoView = (
  ref: RefObject<Element | null>,
  { enabled = true, behavior = "smooth", block = "start", ...scrollOptions }: UseScrollIntoViewOptions = {},
): void => {
  // The options are only read when the scroll happens: an object written inline must not replay it on every render
  const scrollIntoView = useEventCallback(() => ref.current?.scrollIntoView({ behavior, block, ...scrollOptions }));

  /**
   * Scroll to the element each time the hook gets enabled
   */
  useEffect(() => {
    if (enabled) {
      scrollIntoView();
    }
  }, [enabled, scrollIntoView]);
};

export default useScrollIntoView;
