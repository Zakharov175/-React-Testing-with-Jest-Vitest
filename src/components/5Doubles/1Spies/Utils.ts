export const onItemSelect = (item: string) => {
  console.log(`Selected item ${item}`);
};

export const onItemSelectWithTime = (item: string) => {
  console.log(`Select item ${item} at ${Date.now()}`);
};
