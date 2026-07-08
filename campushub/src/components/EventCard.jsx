import { Link } from "react-router-dom";
import styles from "./EventCard.module.css";

function formatDate(isoDate) {
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function EventCard({ event, clubName }) {
  return (
    <Link to={`/events/${event.id}`} className={styles.card}>
      <img className={styles.image} src={event.imageUrl} alt="" />
      <div className={styles.body}>
        {clubName && <span className={styles.club}>{clubName}</span>}
        <h3 className={styles.title}>{event.title}</h3>
        <p className={styles.meta}>
          {formatDate(event.date)} · {event.time} · {event.location}
        </p>
      </div>
    </Link>
  );
}
