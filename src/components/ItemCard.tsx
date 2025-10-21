import styles from "./ItemCard.module.css";

export default function ItemCard(props) {
  return (
    <>
      <div className={styles.card}>
        <div>
          <img
            className={styles["card-image"]}
            src={props.cardData.imagePath}
          />
        </div>
        <div className={styles["card-footer"]}>
          <div className={styles["footer-left-data"]}>
            <span className={styles["item-creator-name"]}>
              {props.cardData.creator}
            </span>
            <div></div>
            <span>{props.cardData.title}</span>
          </div>
          <div className={styles["item-price"]}>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
              {props.cardData.pricingOption === 0
                ? props.cardData.price + " $"
                : props.cardData.pricingOption === 1
                ? "FREE"
                : "View Only"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
