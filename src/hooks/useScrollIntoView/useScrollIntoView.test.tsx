import { render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import useScrollIntoView, { UseScrollIntoViewOptions } from "@/hooks/useScrollIntoView/useScrollIntoView";

interface TargetProps {
  options?: UseScrollIntoViewOptions;
}

const Target = ({ options }: TargetProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useScrollIntoView(ref, options);

  return <div ref={ref} />;
};

describe("useScrollIntoView", () => {
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    // jsdom does not implement scrollIntoView
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    scrollIntoView.mockClear();
  });

  it("scrolls smoothly to the top of the element on mount by default", () => {
    render(<Target />);

    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  });

  it("leaves the page where it is while disabled", () => {
    render(<Target options={{ enabled: false }} />);

    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("scrolls once enabled", () => {
    const { rerender } = render(<Target options={{ enabled: false }} />);

    rerender(<Target options={{ enabled: true }} />);

    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it("scrolls the element the ref is on", () => {
    const { container } = render(<Target />);

    expect(scrollIntoView.mock.instances[0]).toBe(container.firstChild);
  });

  it("does not scroll again on a render that stays enabled, even with new options", () => {
    const { rerender } = render(<Target options={{ block: "center", enabled: true }} />);

    rerender(<Target options={{ block: "center", enabled: true }} />);

    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it("scrolls again each time it is enabled", () => {
    const { rerender } = render(<Target options={{ enabled: true }} />);

    rerender(<Target options={{ enabled: false }} />);
    rerender(<Target options={{ enabled: true }} />);

    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it("scrolls with the options given, keeping the defaults of the others", () => {
    render(<Target options={{ block: "center", inline: "nearest" }} />);

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "center", inline: "nearest" });
  });
});
