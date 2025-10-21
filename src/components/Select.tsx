// ...existing code...
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import NativeSelect from "@mui/material/NativeSelect";
import { handleSelectChange as handleSelectChangeAction } from "../app/store/slice/itemsSlice";
import { useAppDispatch } from "../app/hooks/hooks";

export default function SortSelect() {
  const dispatch = useAppDispatch();

  function onSelectChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const selectedValue = event.target.value;
    dispatch(handleSelectChangeAction({ sortBy: selectedValue }));
  }

  return (
    <Box
      sx={{
        minWidth: 180,
        display: "flex",
        flexDirection: "row",
        backgroundColor: "black",
        padding: "0.5rem",
      }}
      mt={6}
      justifySelf={"flex-end"}
    >
      <FormControl>
        <InputLabel
          variant="standard"
          htmlFor="uncontrolled-native"
          sx={{ color: "white" }}
        >
          Sort by
        </InputLabel>
        <NativeSelect
          defaultValue={"name"}
          inputProps={{
            name: "age",
            id: "uncontrolled-native",
          }}
          sx={{
            color: "white",
            // keep dropdown options readable
            "& option": { color: "black" },
            width: 250,
          }}
          onChange={onSelectChange}
        >
          <option value={"name"}>Name</option>
          <option value={"higherPrice"}>Higher Price</option>
          <option value={"lowerPrice"}>Lower Price</option>
        </NativeSelect>
      </FormControl>
    </Box>
  );
}
