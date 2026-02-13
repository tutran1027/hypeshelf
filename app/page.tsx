import { RecommendationsList } from "@/components/RecommendationsList";
import { RecommendationForm } from "@/components/RecommendationForm";
import { SignedIn } from "@clerk/nextjs";

export default function HomePage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Latest Recommendations
        </h2>
        <p className="text-gray-600">
          Discover the latest books and media recommendations from our community
        </p>
      </div>

      <SignedIn>
        <div className="mb-8">
          <RecommendationForm />
        </div>
      </SignedIn>

      <RecommendationsList />
    </div>
  );
}
