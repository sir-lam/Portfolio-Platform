import {useState} from "react";
import Header from "./components/Header.jsx";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import Projectlist from "./components/ProjectList";
import UseProjects from "./hooks/useProjects.jsx";
import FilterProjects from "./utils/FilterProjects";
import styles from "./styles/App.module.css";

function App ({initialProject}) {
  const {projects, addProject, deleteProject} = UseProjects(initialProject);
  const [searchText, setSearchText] = useState('');
  const filteredProjects = FilterProjects(projects, searchText);

  return (
    <div>
      <Header />
      <main className={styles.main}>
        <ProjectForm onAddProject={addProject} />
        <section className={styles.projects}>
          <SearchBar searchText={searchText} onSearchChange={setSearchText} />
          <Projectlist
            projects={filteredProjects}
            totalCount={projects.length}
            onDeleteProject={deleteProject} />
        </section>
      </main>
    </div>
  );
}

export default App