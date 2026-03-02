import styles from "./Menu.module.css";
import Dish from "./Dish";

export default function Menu({ dishes }) {
  return (
    <section className={styles.wrapper} aria-label="Meny">
      <div className={styles.grid}>
        {dishes.map((dish) => (
          <Dish key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
}