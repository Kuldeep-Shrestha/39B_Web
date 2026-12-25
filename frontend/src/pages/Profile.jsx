import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import AvatarUploader from "../components/profile/AvatarUploader";
import { useAuth } from "../hooks/useAuth";
export default function Profile() {
  const { user } = useAuth();
  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Your profile
      </h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">
            Profile picture
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            JPG, PNG or WebP, up to 2 MB.
          </p>
          <div className="mt-4">
            <AvatarUploader />
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Details</h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-slate-500">Name</dt>
            <dd className="text-slate-900">{user.name}</dd>
            <dt className="text-slate-500">Email</dt>
            <dd className="break-all text-slate-900">{user.email}</dd>
            <dt className="text-slate-500">Role</dt>
            <dd className="text-slate-900">{user.role}</dd>
            <dt className="text-slate-500">Member since</dt>
            <dd className="text-slate-900">
              {new Date(user.created_at).toLocaleDateString()}
            </dd>
          </dl>
        </Card>
      </div>
    </Container>
  );
}
