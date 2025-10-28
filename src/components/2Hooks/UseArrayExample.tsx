import { useArray } from "./UserArray";

const UseArrayExample = () => {
  const { array, push, filter, update, remove, clear, set } = useArray<number>([
    1, 2, 3, 4, 5, 6,
  ]);

  return (
    <div>
      <div>
        <div>{array.join(", ")}</div>
        <button onClick={() => push(5)}>Add 5</button>
        <br />
        <button onClick={() => update(1, 8)}>Change Second Element To 8</button>
        <br />
        <button onClick={() => remove(1)}>Remove Second Element</button>
        <br />
        <button onClick={() => filter((n) => n < 3)}>
          Keep Numbers Less Than 3
        </button>
        <br />
        <button onClick={() => set([1, 2, 3])}>Set To 1, 2,3</button>
        <br />
        <button onClick={clear}>Clear</button>
        <br />
      </div>
    </div>
  );
};

export default UseArrayExample;
