import * as Yup from "yup";

export const contactFormSchema = Yup.object({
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
