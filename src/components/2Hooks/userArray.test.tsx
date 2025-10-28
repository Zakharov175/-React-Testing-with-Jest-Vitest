import { renderHook, act } from "@testing-library/react";
import { useArray } from "./UserArray";

const variantsForTests = () => {
  const initialArray = [1, 2, 3, 4, 5, 6];
  const renderResult = renderHook(() => useArray<number>(initialArray));
  return {
    initialArray,
    renderResult,
  };
};

describe("UserArray test suits", () => {
  describe("UserArray with numbers", () => {
    it("should return intitial array", () => {
      const { initialArray, renderResult } = variantsForTests();
      expect(renderResult.result.current.array).toEqual(initialArray);
    });
    it("should add new elements to array", () => {
      const { initialArray, renderResult } = variantsForTests();
      expect(renderResult.result.current.array).toEqual(initialArray);

      act(() => {
        renderResult.result.current.push(7);
      });
      expect(renderResult.result.current.array).toEqual([...initialArray, 7]);
    });
    it("should change elements of array", () => {
      const { renderResult } = variantsForTests();
      act(() => {
        renderResult.result.current.update(0, 2);
      });
      expect(renderResult.result.current.array[0]).toBe(2);
    });
    it("should remove elements of array", () => {
      const { renderResult } = variantsForTests();
      act(() => {
        renderResult.result.current.remove(0);
      });
      expect(renderResult.result.current.array).not.toContain(1);
    });
    it("should filter elements of array - less than", () => {
      const { renderResult } = variantsForTests();
      act(() => {
        renderResult.result.current.filter((n) => n < 5);
      });
      expect(renderResult.result.current.array).toEqual([1, 2, 3, 4]);
    });
  });
//   describe("UseArray with strings", () => {
//     it("should remove elements of array - elements that do not start with UpperCase", () => {
//       const initialArray = ["A", "B", "apple", "Map"];
//       const renderResult = renderHook(() => useArray<string>(initialArray));
//     });
//   });
});
