import { SearchAndFilterChip } from "./types";

/**
 * Return number of overflowing chips given a row threshold
 * @param {array} chips - An array of chips
 * @param {Integer} overflowRowLimit - Number of rows to show before counting
 * overflow
 */
export const overflowingChipsCount = (
  chips: NodeListOf<HTMLElement>,
  overflowRowLimit: number,
) => {
  let overflowChips = 0;
  if (chips) {
    chips.forEach((chip) => {
      if (chip.offsetTop > chip.offsetHeight * overflowRowLimit)
        overflowChips++;
    });
  }
  return overflowChips;
};

export const isSameChip = (a: SearchAndFilterChip, b: SearchAndFilterChip) =>
  a.lead === b.lead && a.value === b.value;

/**
 * Check if supplied chip object already exists in searchData prop
 * @param {Object} chip - A chip object {lead: 'foo', value: 'bar'}
 * @param {Array} existingArr - An array of chip objects
 */
export const isChipInArray = (
  chip: SearchAndFilterChip,
  existingArr: SearchAndFilterChip[],
) => existingArr?.some((searchDataItem) => isSameChip(searchDataItem, chip));
