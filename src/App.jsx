import styles from "./App.module.css";
import { meny } from "./data/meny";
import Menu from "./components/Menu";

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Restaurantmeny</h1>
        <p className={styles.subtitle}>Velg noe godt – alt serveres ferskt 🍽️</p>
      </header>

      <main className={styles.main}>
        <Menu dishes={meny} />
      </main>
    </div>
  );
}
