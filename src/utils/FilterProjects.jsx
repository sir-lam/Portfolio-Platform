function FilterProjects(projects, searchText) {
    const text = searchText.trim().toLowerCase();
    if (text === "") return projects;

    return projects.filter(
        (project) => 
            project.title.toLowerCase().includes(text) || project.description.toLowerCase().includes(text) 
    );
}

export default FilterProjects