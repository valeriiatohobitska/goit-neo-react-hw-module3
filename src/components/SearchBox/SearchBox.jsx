import css from "./SearchBox.module.css";

function SearchBox({ value, onChange }) {
  return (
    <div className={css.wrapper}>
      <label className={css.label} htmlFor="search">
        Find contacts by name
      </label>
      <input
        className={css.input}
        id="search"
        type="text"
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBox;
