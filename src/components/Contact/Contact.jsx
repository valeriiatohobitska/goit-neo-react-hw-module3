import css from "./Contact.module.css";

function Contact({ contact, onDelete }) {
  return (
    <div className={css.card}>
      <div className={css.info}>
        <p className={css.text}>{contact.name}</p>
        <p className={css.text}>{contact.number}</p>
      </div>
      <button
        className={css.button}
        type="button"
        onClick={() => onDelete(contact.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default Contact;
