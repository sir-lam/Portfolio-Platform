import {useEffect, useState} from "react";
import seedProjects from "../data/seedProjects"

const STORAGE_KEY = "showcase-projects";

function loadProjects(initialProjects) {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialProjects;
    } catch {
        return initialProjects;
    }
}

function UseProjects(initialProjects = seedProjects) {
    const [projects, setProjects] = useState(() => loadProjects(initialProjects));

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }, [projects]);

    function addProject(title, description) {
        const newProject = {
            id: Date.now(),
            title: title.trim(),
            description: description.trim(),
        };
        setProjects((current) => [...current, newProject]);
    }

    function deleteProject(id) {
        setProjects((current) => current.filter((project) => project.id !== id));
    }
    return {projects, addProject, deleteProject};
}

export default UseProjects