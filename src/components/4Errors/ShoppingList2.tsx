import { useState } from "react";

const ShoppingList2 = (props: {
  groceries: string[];
  selectItem: Function;
}) => {
  const [items, setItems] = useState<
    {
      text: string;
      checked: boolean;
    }[]
  >(props.groceries.map((item) => ({ text: item, checked: false })));
  const hasDuplicates =
    props.groceries.length !== new Set(props.groceries).size;
  if (hasDuplicates) {
    return <p style={{ color: "red" }}>List has duplicates!</p>;
  }

  const handleItemChecked = (item: string) => {
    setItems((prevItems) => {
      return prevItems.map((prevItems) => {
        if (prevItems.text === item) {
          return { ...prevItems, checked: !prevItems.checked };
        }
        return prevItems;
      });
    });
    props.selectItem(item);
  };

  return (
    <ul>
      {items.map((a) => {
        return (
          <li
            style={{
              textDecoration: a.checked ? "line-through" : "none",
              cursor: "pointer",
            }}
            key={a.text}
            onClick={() => handleItemChecked(a.text)}
          >
            {" "}
            {a.text}
          </li>
        );
      })}
    </ul>
  );
};

export default ShoppingList2;
