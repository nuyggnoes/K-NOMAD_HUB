// 예산 타입
export type Budget = "100만원 이하" | "100~200만원" | "200만원 이상";

// 지역 타입
export type Region =
  | "수도권"
  | "경상도"
  | "전라도"
  | "충청도"
  | "강원도"
  | "제주도";

// 환경 타입
export type Environment = "자연친화" | "도심선호" | "카페작업" | "코워킹 필수";

// 계절 타입
export type Season = "봄" | "여름" | "가을" | "겨울";

// 필터 타입 (전체 옵션 포함)
export type BudgetFilter = "전체" | Budget;
export type RegionFilter = "전체" | Region;
export type EnvironmentFilter = Environment;
export type SeasonFilter = Season;

// 필터 상태 인터페이스
export interface FilterState {
  budget: BudgetFilter;
  region: RegionFilter;
  environment: EnvironmentFilter[];
  season: SeasonFilter[];
}

// 필터 초기값
export const initialFilterState: FilterState = {
  budget: "전체",
  region: "전체",
  environment: [],
  season: [],
};

// 필터 옵션 상수
export const BUDGET_OPTIONS: BudgetFilter[] = [
  "전체",
  "100만원 이하",
  "100~200만원",
  "200만원 이상",
];

export const REGION_OPTIONS: RegionFilter[] = [
  "전체",
  "수도권",
  "경상도",
  "전라도",
  "충청도",
  "강원도",
  "제주도",
];

export const ENVIRONMENT_OPTIONS: EnvironmentFilter[] = [
  "자연친화",
  "도심선호",
  "카페작업",
  "코워킹 필수",
];

export const SEASON_OPTIONS: SeasonFilter[] = ["봄", "여름", "가을", "겨울"];

// 도시 타입
export interface City {
  id: string;
  name: string;
  nameEn: string;
  province: string;
  emoji: string;
  budget: Budget;
  region: Region;
  environment: Environment[];
  bestSeason: Season[];
  likes: number;
  dislikes: number;
}

// 리뷰 타입
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userJob: string;
  cityId: string;
  cityName: string;
  rating: number;
  content: string;
  stayDuration: string;
  createdAt: string;
}

// 활동 타입
export interface ActivityItem {
  id: string;
  type: "traveling" | "signup" | "meetup";
  userName?: string;
  cityName?: string;
  count?: number;
  date?: string;
  location?: string;
  participants?: number;
  createdAt: string;
}
