import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import { getEnrolledStudents } from "../../api/courses";
export default function EnrolledList({ courseId }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    getEnrolledStudents(courseId)
      .then((data) => setStudents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [courseId]);
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      {loading && <p className="text-sm text-slate-600">Loading students...</p>}
      <Alert>{error}</Alert>
      {!loading && !error && students.length === 0 && (
        <p className="text-sm text-slate-600">No students enrolled yet.</p>
      )}
      <ul className="flex flex-col gap-3">
        {students.map((student) => (
          <li key={student.id} className="flex items-center gap-3">
            <Avatar user={student} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">
                {student.name}
              </p>
              <p className="truncate text-xs text-slate-600">{student.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
