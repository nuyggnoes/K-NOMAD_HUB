import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { mockReviews } from "@/data/mock-cities";

export function ReviewSlider() {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl">
            💬 사용자 리뷰
          </h2>
          <p className="text-muted-foreground">
            실제 노마드들의 생생한 경험담을 확인하세요
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {mockReviews.map((review) => (
            <Card
              key={review.id}
              className="relative overflow-hidden bg-background transition-shadow hover:shadow-lg"
            >
              {/* Quote Icon */}
              <div className="absolute right-4 top-4 text-muted/20">
                <Quote className="h-10 w-10" />
              </div>

              <CardContent className="p-6">
                {/* Review Content */}
                <blockquote className="mb-6 text-base leading-relaxed">
                  &ldquo;{review.content}&rdquo;
                </blockquote>

                {/* Rating */}
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                </div>

                {/* User Info */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white">
                    {review.userName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">@{review.userName}</p>
                    <p className="text-sm text-muted-foreground">
                      {review.userJob}
                    </p>
                  </div>
                </div>

                {/* City & Duration */}
                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{review.cityName}</span>
                  <span>•</span>
                  <span>{review.stayDuration} 체류</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">이전</span>
          </Button>
          <div className="flex gap-2">
            <span className="h-2 w-8 rounded-full bg-primary" />
            <span className="h-2 w-2 rounded-full bg-muted" />
            <span className="h-2 w-2 rounded-full bg-muted" />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">다음</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
