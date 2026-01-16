import { notFound } from "next/navigation";
import { getCityById, getReviewsByCityId, getAllCityIds } from "@/lib/cities";
import { CityHeader } from "@/components/city/CityHeader";
import { CityInfo } from "@/components/city/CityInfo";
import { CityActions } from "@/components/city/CityActions";
import { CityReviews } from "@/components/city/CityReviews";

interface CityPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const cityIds = getAllCityIds();
  return cityIds.map((id) => ({ id }));
}

export async function generateMetadata({ params }: CityPageProps) {
  const { id } = await params;
  const city = getCityById(id);

  if (!city) {
    return { title: "도시를 찾을 수 없습니다" };
  }

  return {
    title: `${city.name} - K-Nomad`,
    description: `${city.name}(${city.province})의 디지털 노마드 정보. 예산: ${city.budget}, 추천 계절: ${city.bestSeason.join(", ")}`,
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { id } = await params;
  const city = getCityById(id);

  if (!city) {
    notFound();
  }

  const reviews = getReviewsByCityId(id);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="space-y-6">
        <CityHeader city={city} />
        <CityActions initialLikes={city.likes} initialDislikes={city.dislikes} />
        <CityInfo city={city} />
        <CityReviews reviews={reviews} cityName={city.name} />
      </div>
    </div>
  );
}
