import styles from "../styles/Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p>&copy; {year} Alex Morgan. Built with Next.js.</p>
      <div className={styles.social}>
        <a href="https://github.com/example" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/example" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="mailto:hello@example.com">Email</a>
      </div>
    </footer>
  );
}
