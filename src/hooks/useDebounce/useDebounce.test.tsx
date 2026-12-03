import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import useDebounce from "@/hooks/useDebounce/useDebounce";

const DELAY = 300;

describe("useDebounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("gives the value back once the delay has passed without another change", () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, DELAY), { initialProps: { value: "a" } });

    rerender({ value: "ab" });
    expect(result.current).toBe("a");

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(result.current).toBe("ab");
  });

  it("calls the callback of the latest render, not the one of the first", () => {
    const first = vi.fn();
    const latest = vi.fn();
    const { rerender } = renderHook(({ value, onDebounce }) => useDebounce(value, { delay: DELAY, onDebounce }), {
      initialProps: { onDebounce: first, value: "a" },
    });

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });
    first.mockClear();

    rerender({ onDebounce: latest, value: "ab" });

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(latest).toHaveBeenCalledWith("ab");
    expect(first).not.toHaveBeenCalled();
  });

  it("does not start the delay again when only the callback changes", () => {
    const first = vi.fn();
    const latest = vi.fn();
    const { rerender } = renderHook(({ onDebounce }) => useDebounce("a", { delay: DELAY, onDebounce }), {
      initialProps: { onDebounce: first },
    });

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });
    rerender({ onDebounce: latest });

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(first).toHaveBeenCalledTimes(1);
    expect(latest).not.toHaveBeenCalled();
  });
});
