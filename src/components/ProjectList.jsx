import ProjectCard from "./ProjectCard";
import styles from "../styles/ProjectList.module.css";

function ProjectList({projects, totalCount, onDeleteProject}) {
    return (
        <div className={styles.wrapper}>
            <p className={styles.count}>Showing {projects.length} of {totalCount} projects</p>

            {projects.length === 0 ? (
                <p className={styles.empty}>No projects Found</p>
            ):(
                <ul className={styles.list}>
                    {projects.map((project) => (
                        <ProjectCard 
                            key={project.id}
                            id={project.id}
                            title={project.title}
                            description={project.description}
                            onDelete={onDeleteProject} />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ProjectList