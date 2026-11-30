import styles from "../styles/SearchBar.module.css";

function SearchBar({searchText, onSearchChange}) {
    return (
        <div className={styles.searchBar}>
            <input type="text"
                placeholder="Search Projects"
                aria-label="Search Projects"
                value={searchText}
                onChange={(e) => onSearchChange(e.target.value)} />
        </div>
    );
}

export default SearchBar