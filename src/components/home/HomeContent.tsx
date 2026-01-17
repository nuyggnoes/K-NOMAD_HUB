"use client";

import { useState, useMemo } from "react";
import { FilterBar } from "./FilterBar";
import { CityGrid } from "./CityGrid";
import { mockCities } from "@/data/mock-cities";
import {
  type FilterState,
  type City,
  initialFilterState,
} from "@/types/city";

// 필터링 함수
function filterCities(cities: City[], filters: FilterState): City[] {
  return cities.filter((city) => {
    // 예산 필터 (전체가 아닐 경우 일치 여부 확인)
    if (filters.budget !== "전체" && city.budget !== filters.budget) {
      return false;
    }

    // 지역 필터 (전체가 아닐 경우 일치 여부 확인)
    if (filters.region !== "전체" && city.region !== filters.region) {
      return false;
    }

    // 환경 필터 (다중 선택 - 선택된 환경 중 하나라도 포함되어야 함)
    if (filters.environment.length > 0) {
      const hasMatchingEnvironment = filters.environment.some((env) =>
        city.environment.includes(env)
      );
      if (!hasMatchingEnvironment) {
        return false;
      }
    }

    // 계절 필터 (다중 선택 - 선택된 계절 중 하나라도 포함되어야 함)
    if (filters.season.length > 0) {
      const hasMatchingSeason = filters.season.some((season) =>
        city.bestSeason.includes(season)
      );
      if (!hasMatchingSeason) {
        return false;
      }
    }

    return true;
  });
}

export function HomeContent() {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);

  const filteredCities = useMemo(
    () => filterCities(mockCities, filters),
    [filters]
  );

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  return (
    <>
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />
      <CityGrid cities={filteredCities} />
    </>
  );
}
