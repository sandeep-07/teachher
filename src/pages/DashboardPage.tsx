import { useUsers } from "../hooks/useUsers";
import { usePosts } from "../hooks/usePosts";
import { PageHeader } from "../components/shared/PageHeader";
import { Spinner } from "../components/ui/Spinner";
import { useAuthStore } from "../store/auth.store";
import { Card } from "../components/shared/Card";

function StatCard({
  label,
  value,
  loading,
}: {
  label: string;
  value: number;
  loading: boolean;
}) {
  return (
    <Card title={label}>
      <div className="text-2xl font-semibold">
        {loading ? <Spinner size="sm" /> : value}
      </div>
    </Card>
  );
}

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: users, isLoading: lu } = useUsers();
  const { data: posts, isLoading: lp } = usePosts();

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name ?? "Guest"}`}
        description="Overview of your application"
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Users" value={users?.length ?? 0} loading={lu} />
        <StatCard label="Posts" value={posts?.length ?? 0} loading={lp} />
        <StatCard
          label="Your role"
          value={user?.role === "admin" ? 1 : 0}
          loading={false}
        />
      </div>
    </div>
  );
}
