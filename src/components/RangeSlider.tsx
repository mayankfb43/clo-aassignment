// ...existing code...
import * as React from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { useAppDispatch, useAppSelector } from "../app/hooks/hooks";
import { handleSliderChange } from "../app/store/slice/itemsSlice";

function valuetext(value: number) {
  return `${value}`;
}

export default function RangeSlider() {
  // initialize to full 0-999 range
  const [value, setValue] = React.useState<number[]>([0, 999]);
  const pricingOption = useAppSelector((state) => state.items.pricingOption);
  const dispatch = useAppDispatch();

  // MUI Slider onChange signature: (event, value)
  const handleChange = (
    _event: Event | React.SyntheticEvent<Element, Event>,
    newValue: number | number[]
  ) => {
    setValue(newValue as number[]);
  };

  // onChangeCommitted fires when the user releases the slider
  const handleChangeCommitted = (
    _event: Event | React.SyntheticEvent<Element, Event>,
    newValue: number | number[]
  ) => {
    dispatch(handleSliderChange({ priceRange: newValue as number[] }));
  };

  return (
    <Box
      sx={{
        width: 250,
        display: "flex",
        flexDirection: "row",
        gap: 3,
        alignItems: "center",
      }}
    >
      <label>Range</label>
      <Slider
        getAriaLabel={() => "Price range"}
        value={value}
        onChange={handleChange}
        onChangeCommitted={handleChangeCommitted}
        valueLabelDisplay="on" // always show labels
        valueLabelFormat={valuetext}
        getAriaValueText={valuetext}
        min={0}
        max={999}
        step={1}
        disabled={!pricingOption.includes("0")}
      />
    </Box>
  );
}
// ...existing code...
