import "./App.css";
import { useAppSelector, useAppDispatch } from "../src/app/hooks/hooks";
import {
  fetchItems,
  setSearchKeyword,
  changePricingOption,
} from "./app/store/slice/itemsSlice";
import { useEffect } from "react";
import ContentList from "./components/ContentList";
import PricingOption from "./components/PricingOptions";
import SearchBar from "./components/SearchBar";
import styles from "./components/ContentList.module.css";
import SortSelect from "./components/Select";
import { Skeleton } from "@mui/material";

function App() {
  const loading = useAppSelector((state) => state.items.loading);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const init = async () => {
      // ✅ Step 1: Fetch items first
      await dispatch(fetchItems());

      // ✅ Step 2: Then read params and set Redux state
      const params = new URLSearchParams(window.location.search);

      const search = params.get("search");
      if (search) {
        dispatch(setSearchKeyword({ searchKeyword: search }));
      }

      const po = params.get("po");
      if (po) {
        const values = po.split(",").filter(Boolean);
        values.forEach((v) =>
          dispatch(changePricingOption({ pricingOption: v, type: "add" }))
        );
      }
    };

    init();
  }, [dispatch]);

  return (
    <div className={styles["app-grid-container"]}>
      <div className={styles["grid-search"]}>
        <SearchBar />
      </div>
      <div className={styles["grid-pricing-option"]}>
        <PricingOption />
      </div>
      <div className={styles["grid-sort-select"]}>
        <SortSelect />
      </div>
      <div className={styles["grid-content-list"]}>
        {loading ? (
          <>
            {/* darker background skeletons for dark UI */}
            <Skeleton
              sx={{ width: "1096px", bgcolor: "#2a2a2a" }}
              animation="wave"
            />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
            <Skeleton sx={{ bgcolor: "#2a2a2a" }} animation="wave" />
          </>
        ) : (
          <ContentList />
        )}
      </div>
    </div>
  );
}

export default App;
