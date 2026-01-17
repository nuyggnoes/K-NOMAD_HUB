"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, RotateCcw } from "lucide-react";
import {
  type FilterState,
  type BudgetFilter,
  type RegionFilter,
  type EnvironmentFilter,
  type SeasonFilter,
  BUDGET_OPTIONS,
  REGION_OPTIONS,
  ENVIRONMENT_OPTIONS,
  SEASON_OPTIONS,
} from "@/types/city";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
}

// 필터 행 컴포넌트
interface FilterRowProps {
  icon: string;
  label: string;
  children: React.ReactNode;
}

function FilterRow({ icon, label, children }: FilterRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="flex min-w-[70px] items-center gap-1.5 text-sm font-medium text-muted-foreground">
        <span>{icon}</span>
        {label}:
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

// 단일 선택 버튼 컴포넌트
interface SingleSelectButtonProps<T extends string> {
  value: T;
  selected: T;
  onSelect: (value: T) => void;
}

function SingleSelectButton<T extends string>({
  value,
  selected,
  onSelect,
}: SingleSelectButtonProps<T>) {
  const isSelected = value === selected;
  return (
    <Button
      variant={isSelected ? "default" : "outline"}
      size="sm"
      className={cn(
        "h-8 text-xs",
        isSelected && "bg-primary text-primary-foreground"
      )}
      onClick={() => onSelect(value)}
      aria-pressed={isSelected}
    >
      {value}
    </Button>
  );
}

// 다중 선택 버튼 컴포넌트
interface MultiSelectButtonProps<T extends string> {
  value: T;
  selected: T[];
  onToggle: (value: T) => void;
}

function MultiSelectButton<T extends string>({
  value,
  selected,
  onToggle,
}: MultiSelectButtonProps<T>) {
  const isSelected = selected.includes(value);
  return (
    <Button
      variant={isSelected ? "default" : "outline"}
      size="sm"
      className={cn(
        "h-8 text-xs",
        isSelected && "bg-primary text-primary-foreground"
      )}
      onClick={() => onToggle(value)}
      aria-pressed={isSelected}
    >
      {value}
    </Button>
  );
}

export function FilterBar({ filters, onFilterChange, onReset }: FilterBarProps) {
  // 예산 필터 변경
  const handleBudgetChange = (budget: BudgetFilter) => {
    onFilterChange({ ...filters, budget });
  };

  // 지역 필터 변경
  const handleRegionChange = (region: RegionFilter) => {
    onFilterChange({ ...filters, region });
  };

  // 환경 필터 토글
  const handleEnvironmentToggle = (env: EnvironmentFilter) => {
    const newEnvironment = filters.environment.includes(env)
      ? filters.environment.filter((e) => e !== env)
      : [...filters.environment, env];
    onFilterChange({ ...filters, environment: newEnvironment });
  };

  // 계절 필터 토글
  const handleSeasonToggle = (season: SeasonFilter) => {
    const newSeason = filters.season.includes(season)
      ? filters.season.filter((s) => s !== season)
      : [...filters.season, season];
    onFilterChange({ ...filters, season: newSeason });
  };

  // 개별 필터 제거
  const removeBudgetFilter = () => {
    onFilterChange({ ...filters, budget: "전체" });
  };

  const removeRegionFilter = () => {
    onFilterChange({ ...filters, region: "전체" });
  };

  const removeEnvironmentFilter = (env: EnvironmentFilter) => {
    onFilterChange({
      ...filters,
      environment: filters.environment.filter((e) => e !== env),
    });
  };

  const removeSeasonFilter = (season: SeasonFilter) => {
    onFilterChange({
      ...filters,
      season: filters.season.filter((s) => s !== season),
    });
  };

  // 필터가 적용되었는지 확인
  const hasActiveFilters =
    filters.budget !== "전체" ||
    filters.region !== "전체" ||
    filters.environment.length > 0 ||
    filters.season.length > 0;

  // 적용된 필터 목록 생성
  const activeFilterBadges: {
    label: string;
    onRemove: () => void;
  }[] = [];

  if (filters.budget !== "전체") {
    activeFilterBadges.push({
      label: `예산: ${filters.budget}`,
      onRemove: removeBudgetFilter,
    });
  }

  if (filters.region !== "전체") {
    activeFilterBadges.push({
      label: `지역: ${filters.region}`,
      onRemove: removeRegionFilter,
    });
  }

  filters.environment.forEach((env) => {
    activeFilterBadges.push({
      label: `환경: ${env}`,
      onRemove: () => removeEnvironmentFilter(env),
    });
  });

  filters.season.forEach((season) => {
    activeFilterBadges.push({
      label: `계절: ${season}`,
      onRemove: () => removeSeasonFilter(season),
    });
  });

  return (
    <section className="border-b bg-muted/30 py-4">
      <div className="container mx-auto max-w-7xl px-4">
        {/* 필터 그리드 */}
        <div className="flex flex-col gap-3">
          {/* 예산 필터 */}
          <FilterRow icon="💰" label="예산">
            {BUDGET_OPTIONS.map((option) => (
              <SingleSelectButton
                key={option}
                value={option}
                selected={filters.budget}
                onSelect={handleBudgetChange}
              />
            ))}
          </FilterRow>

          {/* 지역 필터 */}
          <FilterRow icon="📍" label="지역">
            {REGION_OPTIONS.map((option) => (
              <SingleSelectButton
                key={option}
                value={option}
                selected={filters.region}
                onSelect={handleRegionChange}
              />
            ))}
          </FilterRow>

          {/* 환경 필터 */}
          <FilterRow icon="🌿" label="환경">
            {ENVIRONMENT_OPTIONS.map((option) => (
              <MultiSelectButton
                key={option}
                value={option}
                selected={filters.environment}
                onToggle={handleEnvironmentToggle}
              />
            ))}
          </FilterRow>

          {/* 계절 필터 */}
          <FilterRow icon="🌸" label="계절">
            {SEASON_OPTIONS.map((option) => (
              <MultiSelectButton
                key={option}
                value={option}
                selected={filters.season}
                onToggle={handleSeasonToggle}
              />
            ))}
          </FilterRow>
        </div>

        {/* 적용된 필터 표시 */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4">
            <span className="text-xs font-medium text-muted-foreground">
              적용된 필터:
            </span>
            {activeFilterBadges.map((badge, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="gap-1 pr-1 text-xs"
              >
                {badge.label}
                <button
                  onClick={badge.onRemove}
                  className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                  aria-label={`${badge.label} 필터 제거`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="h-7 gap-1.5 text-xs text-muted-foreground"
              onClick={onReset}
            >
              <RotateCcw className="h-3 w-3" />
              초기화
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
