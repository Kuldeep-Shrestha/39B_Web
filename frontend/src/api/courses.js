import { api } from "./client";
export function getCourses() {
  return api("/courses");
}
export function createCourse(data) {
  return api("/courses", { method: "POST", body: data });
}
export function updateCourse(id, data) {
  return api(`/courses/${id}`, { method: "PUT", body: data });
}
export function deleteCourse(id) {
  return api(`/courses/${id}`, { method: "DELETE" });
}
export function enrollInCourse(id) {
  return api(`/courses/${id}/enroll`, { method: "POST" });
}
export function leaveCourse(id) {
  return api(`/courses/${id}/enroll`, { method: "DELETE" });
}

export function getEnrolledStudents(id) {
  return api(`/courses/${id}/students`);
}
export function uploadMaterial(id, formData) {
  return api(`/courses/${id}/material`, { method: "PUT", body: formData });
}
export function removeMaterial(id) {
  return api(`/courses/${id}/material`, { method: "DELETE" });
}
export function materialUrl(id) {
  return `${import.meta.env.VITE_API_URL}/courses/${id}/material`;
}
