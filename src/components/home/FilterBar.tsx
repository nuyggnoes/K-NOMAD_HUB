import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Wallet,
  Wifi,
  Thermometer,
  LayoutGrid,
  Map,
  X,
  SlidersHorizontal,
} from "lucide-react";

const sortOptions = [
  { value: "popular", label: "인기순" },
  { value: "cost-low", label: "생활비 낮은 순" },
  { value: "cost-high", label: "생활비 높은 순" },
  { value: "internet", label: "인터넷 빠른 순" },
  { value: "rating", label: "평점 높은 순" },
];

export function FilterBar() {
  return (
    <section className="border-b bg-muted/30 py-4">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Left Side - Sort & View Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">정렬:</span>
              <Select defaultValue="popular">
                <SelectTrigger className="h-9 w-[140px]">
                  <SelectValue placeholder="정렬 선택" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1 rounded-lg border bg-background p-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 data-[active=true]:bg-muted"
                data-active="true"
              >
                <LayoutGrid className="h-4 w-4" />
                <span className="sr-only">카드 보기</span>
              </Button>
              <Button variant="ghost" size="sm" className="h-7 px-2">
                <Map className="h-4 w-4" />
                <span className="sr-only">지도 보기</span>
              </Button>
            </div>
          </div>

          {/* Right Side - Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">필터:</span>

            {/* Filter Buttons */}
            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <Wallet className="h-3.5 w-3.5" />
              생활비
            </Button>

            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <Wifi className="h-3.5 w-3.5" />
              인터넷
            </Button>

            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <Thermometer className="h-3.5 w-3.5" />
              기온
            </Button>

            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              더보기
            </Button>

            {/* Reset Button - Show when filters applied */}
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 text-muted-foreground"
            >
              <X className="h-3.5 w-3.5" />
              초기화
            </Button>
          </div>
        </div>

        {/* Active Filters - Example */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">적용된 필터:</span>
          <Badge variant="secondary" className="gap-1 text-xs">
            생활비 ₩100만-₩150만
            <button className="ml-1 hover:text-destructive">
              <X className="h-3 w-3" />
            </button>
          </Badge>
          <Badge variant="secondary" className="gap-1 text-xs">
            인터넷 200Mbps+
            <button className="ml-1 hover:text-destructive">
              <X className="h-3 w-3" />
            </button>
          </Badge>
        </div>
      </div>
    </section>
  );
}
