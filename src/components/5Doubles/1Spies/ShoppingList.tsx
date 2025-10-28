import { useState } from "react";

const ShoppingList = (props: { groceries: string[]; selectItem: Function }) => {
  const [items, setItems] = useState<
    {
      text: string;
      checked: boolean;
    }[]
  >(props.groceries.map((item) => ({ text: item, checked: false })));

  const hasDuplicates =
    props.groceries.length !== new Set(props.groceries).size;
  if (hasDuplicates) {
    return <p style={{ color: "red" }}>List has duplicates</p>;
  }

  const handleItemChecked = (item: string) => {
    setItems((prevItems) => {
      return prevItems.map((prevItem) => {
        if (prevItem.text === item) {
          return { ...prevItem, checked: !prevItem.checked };
        }
        return prevItem;
      });
    });
    props.selectItem(item);
  };

  return (
    <ul>
      {items.map((item) => {
        return (
          <li
            style={{ textDecoration: item.checked ? "line-through" : "none" }}
            key={item.text}
            onClick={() => handleItemChecked(item.text)}
          ></li>
        );
      })}
    </ul>
  );
};

export default ShoppingList;
