import { CityCard } from "./CityCard";
import { mockCities } from "@/data/mock-cities";

export function CityGrid() {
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

        {/* City Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mockCities.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      </div>
    </section>
  );
}
