import { CityCard } from "./CityCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { CityWithVotes } from "@/types/database";

type VoteType = "like" | "dislike";

interface CityGridProps {
  cities: CityWithVotes[];
  isLoading?: boolean;
  userVotes: Map<string, VoteType>;
  onVote: (cityId: string, voteType: VoteType) => void;
}

function CityCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-4 w-32" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="flex justify-between pt-2">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
        </div>
      </div>
    </div>
  );
}

export function CityGrid({ cities, isLoading, userVotes, onVote }: CityGridProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl">도시 리스트</h2>
          <p className="text-muted-foreground">
            디지털 노마드들이 가장 사랑하는 한국의 도시들
          </p>
        </div>

        {/* Loading State */}
        {isLoading && cities.length === 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <CityCardSkeleton key={i} />
            ))}
          </div>
        ) : cities.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city) => (
              <CityCard
                key={city.id}
                city={city}
                userVote={city.id ? userVotes.get(city.id) : undefined}
                onVote={onVote}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="mb-2 text-lg font-medium text-muted-foreground">
              조건에 맞는 도시가 없습니다
            </p>
            <p className="text-sm text-muted-foreground">
              필터 조건을 변경해 보세요
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
