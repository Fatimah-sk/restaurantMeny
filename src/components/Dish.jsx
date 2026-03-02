import styles from "./Dish.module.css";

export default function Dish({ dish }) {
  const { tittel, pris, ingredienser, kategori } = dish;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h2 className={styles.name}>{tittel}</h2>
        <span className={styles.price}>{pris}</span>
      </div>

      <p className={styles.ingredients}>
        <span className={styles.label}>Ingredienser:</span> {ingredienser}
      </p>

      <div className={styles.footer}>
        <span className={styles.category}>{kategori}</span>
      </div>
    </article>
  );
}