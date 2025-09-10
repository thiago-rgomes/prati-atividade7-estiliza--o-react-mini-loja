import styles from "./Skeleton.module.css";

export default function Skeleton() {
  return (
    <div className={styles.skeleton}>
      <div style={{ aspectRatio: "1/1" }}></div>
      <div style={{ height: "1rem", width: "100%" }}></div>
      <div style={{ height: "1rem", width: "75%" }}></div>
      <div style={{ height: "1rem", width: "50%" }}></div>
    </div>
  );
}
