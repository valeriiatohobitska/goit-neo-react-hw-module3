import { ErrorMessage, Field, Form, Formik } from "formik";
import { nanoid } from "nanoid";
import * as Yup from "yup";
import css from "./ContactForm.module.css";

const ContactSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Must be at least 3 characters")
    .max(50, "Must be at most 50 characters")
    .required("This field is required"),
  number: Yup.string()
    .trim()
    .min(3, "Must be at least 3 characters")
    .max(50, "Must be at most 50 characters")
    .required("This field is required"),
});

const initialValues = {
  name: "",
  number: "",
};

function ContactForm({ onAddContact }) {
  const handleSubmit = (values, actions) => {
    onAddContact({
      id: nanoid(),
      name: values.name.trim(),
      number: values.number.trim(),
    });

    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={ContactSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label className={css.fieldGroup} htmlFor="name">
          <span className={css.label}>Name</span>
          <Field
            className={css.input}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
          />
          <ErrorMessage className={css.error} name="name" component="span" />
        </label>

        <label className={css.fieldGroup} htmlFor="number">
          <span className={css.label}>Number</span>
          <Field
            className={css.input}
            id="number"
            name="number"
            type="tel"
            autoComplete="tel"
          />
          <ErrorMessage className={css.error} name="number" component="span" />
        </label>

        <button className={css.button} type="submit">
          Add contact
        </button>
      </Form>
    </Formik>
  );
}

export default ContactForm;
