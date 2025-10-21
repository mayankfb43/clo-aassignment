import { useEffect, useRef, useState } from "react";
import { setSearchKeyword } from "../app/store/slice/itemsSlice";
import { useAppDispatch } from "../app/hooks/hooks";
import TextField from "@mui/material/TextField";

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const debounceRef = useRef<number | null>(null);
  const [value, setValue] = useState(""); // Controlled input

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setValue(newValue);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = window.setTimeout(() => {
      dispatch(setSearchKeyword({ searchKeyword: newValue }));

      const url = new URL(window.location.href);
      const params = new URLSearchParams(url.search);

      if (newValue) params.set("search", newValue);
      else params.delete("search");

      window.history.replaceState(
        {},
        "",
        `${url.pathname}?${params.toString()}`
      );
    }, 500);
  }

  // ✅ On mount, load search param from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search") || "";
    if (searchParam) {
      setValue(searchParam);
      dispatch(setSearchKeyword({ searchKeyword: searchParam }));
    }

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [dispatch]);

  return (
    <TextField
      name="searchInput"
      placeholder="Find the items you are looking for..."
      value={value}
      onChange={(e) =>
        handleChange(e as unknown as React.ChangeEvent<HTMLInputElement>)
      }
      variant="outlined"
      fullWidth
      size="small"
      InputProps={{
        sx: {
          backgroundColor: "black",
          color: "white",
          "& .MuiInputBase-input": { color: "white" },
          borderRadius: 0,
          marginTop: "0.5rem",
          width: "100%",
        },
      }}
    />
  );
}
