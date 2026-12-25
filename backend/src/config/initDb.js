import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createStudentsTable, seedStudents } from "../models/studentModel.js";
import { seedAdmin } from "./seedAdmin.js";
import { createCourseTables, seedCourses } from "../models/courseModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createStudentsTable();
  await seedStudents();
  await createCourseTables();
  await seedCourses();
  await seedAdmin();
}
