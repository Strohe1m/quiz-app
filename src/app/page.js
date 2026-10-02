import styles from "./page.module.css";
import StartMenu from "./ui/startMenu/startMenu";

export default function Home() { 
  return (
    <main id={styles.main}>
    <StartMenu />
    </main>
  );
}
