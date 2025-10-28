import { useState } from "react";

export const useArray = <T,>(defaultValue: T[]) => {
  const [array, setArray] = useState(defaultValue);

  const push = (element: T) => {
    setArray((prev) => [...prev, element]);
  };

  const filter = (
    callback: (value: T, index: number, array: T[]) => boolean
  ) => {
    setArray((prev) => prev.filter(callback));
  };

  const update = (index: number, newElement: T) => {
    setArray((prev) => [
      ...prev.slice(0, index),
      newElement,
      ...prev.slice(index + 1, prev.length),
    ]);
  };

  const remove = (index: number) => {
    setArray((prev) => [
      ...prev.slice(0, index),
      ...prev.slice(index + 1, prev.length),
    ]);
  };

  const clear = () => {
    setArray([]);
  };

  return {
    array,
    set: setArray,
    push,
    filter,
    update,
    remove,
    clear,
  };
};

export const useNumber = (defaultValue: number) => {
  const [value, setValue] = useState(defaultValue);

  const inc = () => setValue((prev) => prev + 1);
  const dec = () => setValue((prev) => prev - 1);
  const reset = () => setValue(defaultValue);

  return {
    value,
    inc,
    dec,
    reset,
  };
};

export const useToggle = (defaultValue: boolean) => {
  const [value, setValue] = useState(defaultValue);
  const toggle = () => setValue((prev) => !prev);
  return {
    value,
    toggle,
  };
};

