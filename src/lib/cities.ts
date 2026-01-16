import { mockCities, mockReviews } from "@/data/mock-cities";
import type { City, Review } from "@/types/city";

export function getCityById(id: string): City | undefined {
  return mockCities.find((city) => city.id === id);
}

export function getReviewsByCityId(cityId: string): Review[] {
  return mockReviews.filter((review) => review.cityId === cityId);
}

export function getAllCityIds(): string[] {
  return mockCities.map((city) => city.id);
}
