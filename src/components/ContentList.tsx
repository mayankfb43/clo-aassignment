import { useRef, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks/hooks";
import { loadNextPage } from "../app/store/slice/itemsSlice";
import type { Item } from "../app/types";
import styles from "./ContentList.module.css";
import ItemCard from "./ItemCard";
import Skeleton from "react-loading-skeleton";

export default function ContentList() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.items.results);
  const pageNumber = useAppSelector((state) => state.items.pageNumber);
  const pageSize = useAppSelector((state) => state.items.pageSize);
  const totalItems = useAppSelector((state) => state.items.items.length);
  const loading = useAppSelector((state) => state.items.loading);

  const observer = useRef<IntersectionObserver | null>(null);

  const lastItemRef = useCallback(
    (node: HTMLDivElement) => {
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          const totalPages = Math.ceil(totalItems / pageSize);
          if (pageNumber < totalPages) {
            dispatch(loadNextPage());
          }
        }
      });

      if (node) observer.current.observe(node);
    },
    [dispatch, pageNumber, totalItems, pageSize]
  );

  return (
    <div className={styles["grid-container"]}>
      {loading ? (
        // use darker skeleton colors for dark background
        <Skeleton count={20} baseColor="#2a2a2a" highlightColor="#3d3d3d" />
      ) : (
        items.map((item: Item, index: number) => {
          if (index === items.length - 1) {
            return (
              <div key={index} ref={lastItemRef}>
                <ItemCard cardData={item} />
              </div>
            );
          }
          return (
            <div key={index}>
              <ItemCard cardData={item} />
            </div>
          );
        })
      )}
    </div>
  );
}
