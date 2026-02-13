"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc } from "@/convex/_generated/dataModel";

export function RecommendationsList() {
  const recommendations = useQuery(api.recommendations.getLatest, {
    limit: 20,
  });

  if (recommendations === undefined) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading recommendations...</p>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">
          No recommendations yet. Be the first to share!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {recommendations.map((rec: any) => {
        return <RecommendationCard key={rec._id} recommendation={rec} />;
      })}
    </div>
  );
}

function RecommendationCard({
  recommendation,
}: {
  recommendation: Doc<"recommendations">;
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold text-gray-900">
              {recommendation.title}
            </h3>
            {recommendation.staffPick && (
              <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
                Staff Pick
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-3">
            <span className="font-medium">{recommendation.genre}</span>
          </p>
          <p className="text-gray-700 mb-4">{recommendation.blurb}</p>
          <a
            href={recommendation.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            View Recommendation →
          </a>
        </div>
        {/* TODO: delete button for admins/creator */}
        {/* TODO: staff pick toggle for admins */}
      </div>
      <div className="mt-4 pt-4 border-t text-xs text-gray-400">
        Added {new Date(recommendation.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}
