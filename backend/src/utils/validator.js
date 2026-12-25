const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}
export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}
export function validateStudent(body) {
const { name, course } = body ?? {};
if (typeof name !== "string" || typeof course !== "string") {
return "Name and course must be text";
}
if (name.trim().length < 2) {
return "Name must be at least 2 characters";
}
if (course.trim().length < 2) {
return "Course must be at least 2 characters";
}
return null;
}

export function validateCourse(body) {
const { code, title, credits } = body ?? {};
if (typeof code !== "string" || typeof title !== "string") {
return "Code and title must be text";
}
if (code.trim().length < 2 || code.trim().length > 20) {
return "Code must be 2 to 20 characters";
}
if (title.trim().length < 2) {
return "Title must be at least 2 characters";
}
if (!Number.isInteger(credits) || credits < 1 || credits > 6) {
return "Credits must be a whole number from 1 to 6";
}
return null;
}