import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { Item } from "../../types";
import axios from "axios";

interface ItemState {
  items: Item[]; // full data from API
  results: Item[]; // paginated/filtered data
  loading: boolean;
  pricingOption: string[];
  searchKeyword: string;
  error: string | null;
  pageNumber: number; // current page number
  pageSize: number; // items per page
  priceRange?: string;
  sortBy?: string;
}

const initialState: ItemState = {
  items: [],
  results: [],
  pricingOption: [],
  searchKeyword: "",
  loading: false,
  error: null,
  pageNumber: 0, // start from page 0
  pageSize: 8, // you can adjust
  priceRange: "0,999",
  sortBy: "name",
};

export const fetchItems = createAsyncThunk<Item[]>(
  "items/fetchItems",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(
        `https://closet-recruiting-api.azurewebsites.net/api/data`
      );
      await new Promise((resolve) => setTimeout(resolve, 2000));

      return response.data;
    } catch (err: unknown) {
      return thunkAPI.rejectWithValue((err as Error).message);
    }
  }
);

function getFilteredItems(state: ItemState): Item[] {
  const sk = state.searchKeyword.toLowerCase();
  const [low, high] = (state.priceRange ?? "0,999").split(",").map(Number);

  const toNum = (v: unknown) => {
    const n = Number(v as unknown as number);
    return Number.isFinite(n) ? n : 0;
  };

  const results = state.items
    .filter((item) => {
      return (
        state.pricingOption.length === 0 ||
        state.pricingOption.includes(`${item.pricingOption}`)
      );
    })
    .filter((item) => {
      return (
        item.creator.toLowerCase().includes(sk) ||
        item.title.toLowerCase().includes(sk)
      );
    })
    .filter((item) => {
      const p = toNum(item.price);
      return p >= low && p <= high;
    });

  // sorting (stable-ish by falling back to title when prices are equal)
  if (state.sortBy === "name") {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (state.sortBy === "higherPrice") {
    results.sort((a, b) => {
      const diff = toNum(b.price) - toNum(a.price);
      return diff !== 0 ? diff : a.title.localeCompare(b.title);
    });
  } else if (state.sortBy === "lowerPrice") {
    results.sort((a, b) => {
      const diff = toNum(a.price) - toNum(b.price);
      return diff !== 0 ? diff : a.title.localeCompare(b.title);
    });
  }

  return results;
}

export const itemsSlice = createSlice({
  name: "item",
  initialState,
  reducers: {
    handleSelectChange: (state, action) => {
      state.sortBy = action.payload.sortBy;
      state.results = getFilteredItems(state);
    },
    handleSliderChange: (state, action) => {
      state.priceRange = action.payload.priceRange.join(",");
      state.results = getFilteredItems(state);
    },
    loadNextPage: (state) => {
      const filteredItems = getFilteredItems(state);

      const start = state.pageNumber * state.pageSize;
      const end = start + state.pageSize;

      const nextItems = filteredItems.slice(start, end);

      state.results = [...state.results, ...nextItems];
      state.pageNumber += 1;
    },
    setSearchKeyword: (state, action) => {
      state.searchKeyword = action.payload.searchKeyword;
      state.results = getFilteredItems(state);
    },
    resetCheckboxes: (state) => {
      state.pricingOption = [];
      const sk: string = state.searchKeyword.toLowerCase();
      state.results = state.items.filter((item: Item) => {
        const result =
          item.creator.toLowerCase().includes(sk) ||
          item.title.toLowerCase().includes(sk);
        return result;
      });
    },
    changePricingOption: (state, action) => {
      if (action.payload.type === "add") {
        state.pricingOption = [
          ...state.pricingOption,
          action.payload.pricingOption,
        ];
      } else {
        state.pricingOption = state.pricingOption.filter((option) => {
          return option != action.payload.pricingOption;
        });
      }

      if (action.payload.type === "remove") {
        state.results = getFilteredItems(state);
      } else {
        state.results = getFilteredItems(state);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action: PayloadAction<Item[]>) => {
        state.loading = false;
        state.items = action.payload;

        const filteredItems = getFilteredItems(state);

        // load first page only
        state.pageNumber = 1;
        state.results = filteredItems
          .slice(0, state.pageSize)
          .sort((a, b) => a.title.localeCompare(b.title));
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  changePricingOption,
  resetCheckboxes,
  setSearchKeyword,
  loadNextPage,
  handleSliderChange,
  handleSelectChange,
} = itemsSlice.actions;

export const selectCount = (state: RootState) => state.items.items;

export default itemsSlice.reducer;
