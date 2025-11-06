import styles from "../styles/card.module.css";

export default function UserCard({ name, email }) {
  return (
    <div className={styles.card}>
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
}
