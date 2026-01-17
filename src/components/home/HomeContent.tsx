"use client";

import { useState, useEffect, useTransition, useCallback } from "react";
import { FilterBar } from "./FilterBar";
import { CityGrid } from "./CityGrid";
import { getCities, getUserVotes, voteCity } from "@/app/(data)/actions";
import { type FilterState, initialFilterState } from "@/types/city";
import type { CityWithVotes } from "@/types/database";

type VoteType = "like" | "dislike";

export function HomeContent() {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [cities, setCities] = useState<CityWithVotes[]>([]);
  const [userVotes, setUserVotes] = useState<Map<string, VoteType>>(new Map());
  const [isPending, startTransition] = useTransition();

  // 필터 변경 시 데이터 가져오기
  useEffect(() => {
    startTransition(async () => {
      const [citiesData, votesData] = await Promise.all([
        getCities(filters),
        getUserVotes(),
      ]);
      setCities(citiesData);

      // 사용자 투표를 Map으로 변환
      const votesMap = new Map<string, VoteType>();
      votesData.forEach((vote) => {
        votesMap.set(vote.city_id, vote.vote_type as VoteType);
      });
      setUserVotes(votesMap);
    });
  }, [filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  // Optimistic Update를 사용한 투표 핸들러
  const handleVote = useCallback(
    async (cityId: string, voteType: VoteType) => {
      const previousVote = userVotes.get(cityId);
      const previousCities = [...cities];
      const previousUserVotes = new Map(userVotes);

      // Optimistic Update: 즉시 UI 업데이트
      setCities((prev) =>
        prev.map((city) => {
          if (city.id !== cityId) return city;

          let newLikes = city.likes ?? 0;
          let newDislikes = city.dislikes ?? 0;

          // 이전 투표 제거
          if (previousVote === "like") newLikes--;
          if (previousVote === "dislike") newDislikes--;

          // 새 투표가 이전 투표와 다르면 추가
          if (previousVote !== voteType) {
            if (voteType === "like") newLikes++;
            if (voteType === "dislike") newDislikes++;
          }

          return { ...city, likes: newLikes, dislikes: newDislikes };
        })
      );

      // 사용자 투표 상태 업데이트
      setUserVotes((prev) => {
        const newVotes = new Map(prev);
        if (previousVote === voteType) {
          // 같은 버튼 다시 클릭 → 토글 해제
          newVotes.delete(cityId);
        } else {
          // 다른 버튼 클릭 → 새 투표로 변경
          newVotes.set(cityId, voteType);
        }
        return newVotes;
      });

      // 서버에 투표 요청
      const result = await voteCity(cityId, voteType);

      if (!result.success) {
        // 실패 시 롤백
        setCities(previousCities);
        setUserVotes(previousUserVotes);
        if (result.error) {
          alert(result.error);
        }
      }
    },
    [cities, userVotes]
  );

  return (
    <>
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />
      <CityGrid
        cities={cities}
        isLoading={isPending}
        userVotes={userVotes}
        onVote={handleVote}
      />
    </>
  );
}
