export const validateLogin = (formData) => {
  let errors = {};
  const correctEmail = "m2hse@email.com";
  const correctPassword = "123456";

  if (!formData.email) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = "Email address is invalid";
  }

  if (!formData.password) {
    errors.password = "Password is required";
  } else if (formData.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  if (Object.keys(errors).length === 0) {
    if (
      formData.email !== correctEmail ||
      formData.password !== correctPassword
    ) {
      errors.credentials = "Email or password is incorrect";
    }
  }

  return errors; 
};
