import { ErrorMessage, Field, Form, Formik } from 'formik';
import { toast, ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

const successNotify = () =>
  toast.success(` Your message was received! We will get back to you soon.`, {
    position: `bottom-right`,
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  });

const errorNotify = () =>
  toast.error(
    ` Something went wrong! Please try again later or send us an email at contact@fairdataihub.org`,
    {
      position: `bottom-right`,
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    },
  );

// Ties a field to its validation message for assistive technology.
const errorProps = (name, errors, touched) => {
  const invalid = Boolean(errors[name] && touched[name]);
  return {
    'aria-invalid': invalid,
    'aria-describedby': invalid ? `${name}-error` : undefined,
  };
};

const ContactForm = () => (
  <>
    <Formik
      initialValues={{
        name: ``,
        email: ``,
        institution: ``,
        message: ``,
      }}
      validate={(values) => {
        const errors = {};

        if (!values.name) {
          errors.name = `Required`;
        }

        if (!values.email) {
          errors.email = `Required`;
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
        ) {
          errors.email = `Invalid email address`;
        }

        if (!values.institution) {
          errors.institution = `Required`;
        }

        if (!values.message) {
          errors.message = `Required`;
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting, resetForm }) => {
        // post data to server

        fetch(`/api/contact`, {
          method: `POST`,
          body: JSON.stringify(values),
        })
          .then(async (response) => {
            const res = await response.json();
            if (res.success) {
              successNotify();
              resetForm();
            } else {
              errorNotify();
            }
          })
          .catch((_error) => {
            errorNotify();
          });

        setSubmitting(false);
      }}
    >
      {({ isSubmitting, dirty, handleReset, errors, touched }) => (
        <Form>
          <div className="flex flex-col py-3">
            <label htmlFor="name" className="pb-2 text-base font-medium">
              Your Name
            </label>

            <Field
              type="text"
              id="name"
              name="name"
              aria-required="true"
              {...errorProps('name', errors, touched)}
              className="font-asap focus-visible:ring-primary mb-1 w-full rounded border border-gray-300 px-4 py-2 text-base outline-none focus:border-black focus-visible:ring-2 sm:text-lg"
            />

            <span id="name-error" className="pt-1 text-sm text-red-700">
              <ErrorMessage name="name" />
            </span>
          </div>

          <div className="flex flex-col py-3">
            <label htmlFor="email" className="pb-2 text-base font-medium">
              Your Email Address
            </label>

            <Field
              type="email"
              id="email"
              name="email"
              aria-required="true"
              {...errorProps('email', errors, touched)}
              className="font-asap focus-visible:ring-primary mb-1 w-full rounded border border-gray-300 px-4 py-2 text-base outline-none focus:border-black focus-visible:ring-2 sm:text-lg"
            />

            <span id="email-error" className="pt-1 text-sm text-red-700">
              <ErrorMessage name="email" />
            </span>
          </div>

          <div className="flex flex-col py-3">
            <label htmlFor="institution" className="pb-2 text-base font-medium">
              Your Company or Institution
            </label>

            <Field
              type="text"
              id="institution"
              name="institution"
              aria-required="true"
              {...errorProps('institution', errors, touched)}
              className="font-asap focus-visible:ring-primary mb-1 w-full rounded border border-gray-300 px-4 py-2 text-base outline-none focus:border-black focus-visible:ring-2 sm:text-lg"
            />

            <span id="institution-error" className="pt-1 text-sm text-red-700">
              <ErrorMessage name="institution" />
            </span>
          </div>

          <div className="flex flex-col py-3">
            <label htmlFor="message" className="pb-2 text-base font-medium">
              Tell us more about what you have in mind
            </label>

            <Field
              as="textarea"
              id="message"
              name="message"
              aria-required="true"
              {...errorProps('message', errors, touched)}
              rows="4"
              className="font-asap focus-visible:ring-primary mb-1 w-full rounded border border-gray-300 px-4 py-2 text-base outline-none focus:border-black focus-visible:ring-2 sm:text-lg"
            />

            <span id="message-error" className="pt-1 text-sm text-red-700">
              <ErrorMessage name="message" />
            </span>
          </div>

          <div className="flex w-full flex-row items-center justify-center space-x-4 py-5">
            <button
              type="button"
              onClick={handleReset}
              disabled={!dirty || isSubmitting}
              className="hidden cursor-pointer rounded border-none bg-black px-6 py-2 text-lg text-white ring-2 ring-transparent ring-offset-2 transition-all hover:ring-pink-600 focus:ring-pink-600 focus:outline-none"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer rounded border-none bg-black px-6 py-2 text-lg text-white ring-2 ring-transparent ring-offset-2 transition-all hover:ring-pink-600 focus:ring-pink-600 focus:outline-none"
              data-umami-event="Contact Us Submit button"
            >
              Submit
            </button>
          </div>
        </Form>
      )}
    </Formik>

    <ToastContainer
      position="bottom-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
  </>
);

export default ContactForm;
