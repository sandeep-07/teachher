import { PageHeader } from "../components/shared/PageHeader";

export function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About"
        description="Learn more about this application"
      />

      <div className="mt-4 text-sm text-gray-700 space-y-2">
        <p>This is a demo application built using React and TypeScript.</p>
        <p>It showcases routing, reusable components, and API integration.</p>
        <p>
          The goal is to follow clean architecture and scalable folder
          structure.
        </p>
      </div>
    </div>
  );
}
