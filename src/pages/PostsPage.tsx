import { usePosts } from "../hooks/usePosts";
import { PageHeader } from "../components/shared/PageHeader";
import { EmptyState } from "../components/shared/EmptyState";
import { Spinner } from "../components/ui/Spinner";
import { parseError } from "../utils/parseError";
import { truncate } from "../utils/truncate";

export function PostsPage() {
  const { data, isLoading, error } = usePosts();

  return (
    <div>
      <PageHeader title="Posts" description="All posts from JSONPlaceholder" />

      {isLoading && <Spinner />}
      {error && <p className="text-red-600">{parseError(error)}</p>}
      {data && data.length === 0 && <EmptyState title="No posts" />}

      {data && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {data.slice(0, 30).map((p) => (
            <article
              key={p.id}
              className="border rounded-lg p-4 hover:shadow-sm transition-shadow"
            >
              <h3 className="font-semibold text-sm mb-1 line-clamp-1">
                {p.title}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-3">
                {truncate(p.body, 100)}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
