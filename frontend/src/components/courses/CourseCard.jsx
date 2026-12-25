import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import {
  getEnrolledStudents,
  materialUrl,
  removeMaterial,
  uploadMaterial,
} from "../../api/courses";

export default function CourseCard({
  course,
  isAdmin,
  onToggleEnroll,
  onEdit,
  onDelete,
  onMaterialChange,
}) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [students, setStudents] = useState(null);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setError("");
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("material", file);
      const data = await uploadMaterial(course.id, formData);
      onMaterialChange(data.course);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemoveMaterial() {
    setError("");
    setBusy(true);
    try {
      const data = await removeMaterial(course.id);
      onMaterialChange(data.course);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleRoster() {
    if (students !== null) {
      setStudents(null);
      return;
    }

    setError("");
    setBusy(true);
    try {
      const data = await getEnrolledStudents(course.id);
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const canViewMaterial = course.has_material && (isAdmin || course.enrolled);

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="inline-block rounded-md bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
            {course.code}
          </span>
          <span className="text-xs text-slate-500">
            {course.credits} {course.credits === 1 ? "credit" : "credits"}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-slate-900">
          {course.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          {course.enrolled_count ?? 0} enrolled
        </p>

        {error && (
          <div className="mt-3">
            <Alert>{error}</Alert>
          </div>
        )}

        {canViewMaterial && (
          <div className="mt-3">
            <a
              href={materialUrl(course.id)}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-brand-700 underline hover:text-brand-800"
            >
              View course PDF
            </a>
          </div>
        )}

        {students !== null && (
          <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
            <p className="font-medium text-slate-700">Enrolled students</p>
            {students.length === 0 ? (
              <p className="mt-1 text-slate-500">No students enrolled yet.</p>
            ) : (
              <ul className="mt-1 list-inside list-disc text-slate-600">
                {students.map((s) => (
                  <li key={s.id}>{s.name}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {isAdmin ? (
          confirming ? (
            <>
              <Button variant="danger" onClick={() => onDelete(course)}>
                Yes, delete
              </Button>
              <Button variant="outline" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => onEdit(course)}>
                Edit
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
              <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-brand-600 px-4 text-sm font-semibold text-brand-700 hover:bg-brand-50">
                {busy ? "Working..." : "Upload PDF"}
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  disabled={busy}
                  onChange={handleUpload}
                />
              </label>
              {course.has_material && (
                <Button
                  variant="ghost"
                  disabled={busy}
                  onClick={handleRemoveMaterial}
                >
                  Remove PDF
                </Button>
              )}
              <Button
                variant="ghost"
                disabled={busy}
                onClick={handleToggleRoster}
              >
                {students !== null ? "Hide roster" : "Roster"}
              </Button>
            </>
          )
        ) : (
          <Button
            variant={course.enrolled ? "outline" : "primary"}
            onClick={() => onToggleEnroll(course)}
          >
            {course.enrolled ? "Leave course" : "Enroll"}
          </Button>
        )}
      </div>
    </Card>
  );
}
