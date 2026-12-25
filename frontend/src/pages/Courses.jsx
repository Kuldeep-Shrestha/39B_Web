import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import CourseCard from "../components/courses/CourseCard";
import CourseForm from "../components/courses/CourseForm";
import { useAuth } from "../hooks/useAuth";
import {
  createCourse,
  deleteCourse,
  enrollInCourse,
  getCourses,
  leaveCourse,
  updateCourse,
} from "../api/courses";
export default function Courses() {
  const { isAdmin } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [editing, setEditing] = useState(null);
  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  function replaceCourse(updated) {
    setCourses(
      courses.map((c) => (c.id === updated.id ? { ...c, ...updated } : c)),
    );
  }
  function openForm(course = {}) {
    setNotice("");
    setEditing(course);
  }
  async function handleCreate(data) {
    const created = await createCourse(data);
    setCourses([
      ...courses,
      { ...created, enrolled: false, enrolled_count: 0 },
    ]);
    setEditing(null);
    setNotice("Course added");
  }
  async function handleUpdate(data) {
    const updated = await updateCourse(editing.id, data);
    replaceCourse(updated);
    setEditing(null);
    setNotice("Course updated");
  }
  async function handleDelete(course) {
    setNotice("");
    setError("");
    try {
      await deleteCourse(course.id);
      setCourses(courses.filter((c) => c.id !== course.id));
      setNotice(`${course.code} deleted`);
    } catch (err) {
      setError(err.message);
    }
  }
  async function handleToggleEnroll(course) {
    setNotice("");
    setError("");
    try {
      if (course.enrolled) {
        await leaveCourse(course.id);
        replaceCourse({
          id: course.id,
          enrolled: false,
          enrolled_count: course.enrolled_count - 1,
        });
        setNotice(`You left ${course.code}`);
      } else {
        await enrollInCourse(course.id);
        replaceCourse({
          id: course.id,
          enrolled: true,
          enrolled_count: course.enrolled_count + 1,
        });
        setNotice(`You enrolled in ${course.code}`);
      }
    } catch (err) {
      setError(err.message);
    }
  }
  const myCount = courses.filter((c) => c.enrolled).length;
  const visible = courses.filter((c) => {
    const text = `${c.code} ${c.title}`.toLowerCase();
    const matches = text.includes(search.trim().toLowerCase());
    return matches && (tab === "all" || c.enrolled);
  });
  const isEditingExisting = editing && editing.id;
  return (
    <Container className="py-8 sm:py-12">
      <div
        className="flex flex-col gap-4 sm:flex-row sm:items-end
sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Courses
          </h1>
          <p className="mt-1 text-slate-600">{visible.length} shown</p>
        </div>
        {isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add course
          </Button>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {isAdmin && editing && (
          <CourseForm
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit course" : "Add a course"}
            submitLabel={isEditingExisting ? "Save changes" : "Add course"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}
        {!isAdmin && (
          <div className="flex gap-2">
            <Button
              variant={tab === "all" ? "primary" : "outline"}
              aria-pressed={tab === "all"}
              onClick={() => setTab("all")}
            >
              All courses
            </Button>
            <Button
              variant={tab === "mine" ? "primary" : "outline"}
              aria-pressed={tab === "mine"}
              onClick={() => setTab("mine")}
            >
              My courses ({myCount})
            </Button>
          </div>
        )}
        <Input
          id="course-search"
          type="search"
          label="Search by code or title"
          placeholder="Type to search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading courses...</p>}
        {!loading && visible.length === 0 && (
          <p className="text-slate-600">
            {tab === "mine"
              ? "You are not enrolled in any course yet."
              : "No courses found."}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isAdmin={isAdmin}
              onToggleEnroll={handleToggleEnroll}
              onEdit={openForm}
              onDelete={handleDelete}
              onMaterialChange={replaceCourse}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
