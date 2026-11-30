import styles from "../styles/ProjectCard.module.css";

function ProjectCard({id, title, description, onDelete}) {
    return (
        <li className={styles.card}>
            <div className={styles.image} aria-hidden="true"></div>
            <div className={styles.text}>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>

            <button type="button"
            className={styles.delete}
            onClick={() => onDelete(id)}
            aria-label={`Delete ${title}`}>Delete</button>
        </li>
    );
}

export default ProjectCard