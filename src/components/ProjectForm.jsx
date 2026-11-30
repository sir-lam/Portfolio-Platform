import {useState} from "react";
import styles from "../styles/ProjectForm.module.css";

function ProjectForm({onAddProject}) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if(title.trim() === "" || description.trim() === "") {
            setError(" Fill in both tittle and description")
            return;
        }

        onAddProject(title, description);
        setTitle("");
        setDescription("");
        setError("");
    }

    return (
        <section className={styles.card}>
            <h2>Add Project</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input id="title" 
                    type="text" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} />

                <label htmlFor="description">Description</label>
                <textarea id="description" 
                    rows="4" 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} />

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit">Add</button>

            </form>
        </section>
    );
}

export default ProjectForm