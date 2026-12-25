import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateCourse } from "../../utils/validators";
export default function CourseForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    code: initial?.code ?? "",
    title: initial?.title ?? "",
    credits: initial ? String(initial.credits) : "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateCourse(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await onSubmit({
        code: form.code.trim(),
        title: form.title.trim(),
        credits: Number(form.credits),
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Card className="mb-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-4"
      >
        <Alert>{serverError}</Alert>
        <Input
          id="course-code"
          name="code"
          label="Course code"
          placeholder="For example CS101"
          value={form.code}
          onChange={handleChange}
          error={errors.code}
        />
        <Input
          id="course-title"
          name="title"
          label="Title"
          placeholder="Course title"
          value={form.title}
          onChange={handleChange}
          error={errors.title}
        />
        <Input
          id="course-credits"
          name="credits"
          type="number"
          inputMode="numeric"
          min="1"
          max="6"
          label="Credits (1 to 6)"
          value={form.credits}
          onChange={handleChange}
          error={errors.credits}
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
