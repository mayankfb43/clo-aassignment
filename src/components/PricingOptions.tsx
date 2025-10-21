import { useEffect, useState } from "react";
import styles from "./PricingOptions.module.css";
import {
  changePricingOption,
  resetCheckboxes,
} from "../app/store/slice/itemsSlice";
import { useAppDispatch } from "../app/hooks/hooks";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import RangeSlider from "./RangeSlider";
import { Button, Grid } from "@mui/material";

export default function PricingOption() {
  const dispatch = useAppDispatch();
  const [selected, setSelected] = useState<string[]>([]); // track checked options

  // Update URL param
  function updateURLParams(updated: string[]) {
    const url = new URL(window.location.href);
    const params = new URLSearchParams(url.search);

    if (updated.length) params.set("po", updated.join(","));
    else params.delete("po");

    window.history.replaceState({}, "", `${url.pathname}?${params.toString()}`);
  }

  // Handle checkbox changes
  function handlePricingOptionChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { checked, value } = e.target;
    let updated: string[];

    if (checked) {
      updated = Array.from(new Set([...selected, value]));
      dispatch(changePricingOption({ pricingOption: value, type: "add" }));
    } else {
      updated = selected.filter((v) => v !== value);
      dispatch(changePricingOption({ pricingOption: value, type: "remove" }));
    }

    setSelected(updated);
    updateURLParams(updated);
  }

  // Reset checkboxes
  function handleReset() {
    dispatch(resetCheckboxes());
    setSelected([]);
    updateURLParams([]);
  }

  // ✅ Populate checkboxes from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const poParam = params.get("po");
    if (poParam) {
      const values = poParam.split(",").filter(Boolean);
      setSelected(values);
      values.forEach((v) =>
        dispatch(changePricingOption({ pricingOption: v, type: "add" }))
      );
    }
  }, [dispatch]);

  return (
    <>
      <Grid
        container
        spacing={2}
        mb={-2}
        sx={{ backgroundColor: "black", paddingLeft: "1rem" }}
        marginBottom={"0rem"}
      >
        <Grid size={{ xs: 12, sm: 12, md: 5 }} gap={2}>
          <div className={styles["checkboxes-div"]}>
            <Grid container spacing={2} alignItems={"center"}>
              <div>
                <span>Pricing Option</span>
              </div>
              <div>
                <FormControlLabel
                  control={
                    <Checkbox
                      value="0"
                      checked={selected.includes("0")}
                      onChange={handlePricingOptionChange}
                      sx={{
                        color: "white",
                        "&.Mui-checked": { color: "white" },
                      }}
                    />
                  }
                  label="Paid"
                  sx={{ color: "white" }}
                />
              </div>
            </Grid>
            <div>
              <FormControlLabel
                control={
                  <Checkbox
                    value="1"
                    checked={selected.includes("1")}
                    onChange={handlePricingOptionChange}
                    sx={{ color: "white", "&.Mui-checked": { color: "white" } }}
                  />
                }
                label="Free"
                sx={{ color: "white" }}
              />
            </div>
            <div>
              <FormControlLabel
                control={
                  <Checkbox
                    value="2"
                    checked={selected.includes("2")}
                    onChange={handlePricingOptionChange}
                    sx={{ color: "white", "&.Mui-checked": { color: "white" } }}
                  />
                }
                label="View only"
                sx={{ color: "white" }}
              />
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 6 }}
          display={"flex"}
          alignItems={"center"}
        >
          <RangeSlider />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 1 }}>
          <div>
            <Button
              variant="text"
              onClick={handleReset}
              className={styles["reset-button"]}
            >
              RESET
            </Button>
          </div>
        </Grid>
      </Grid>
    </>
  );
}
