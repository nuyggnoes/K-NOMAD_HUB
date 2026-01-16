import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, UserPlus, Calendar, ChevronRight } from "lucide-react";
import { mockActivities, mockStats } from "@/data/mock-cities";
import Link from "next/link";

export function ActivityFeed() {
  const travelingActivities = mockActivities.filter(
    (a) => a.type === "traveling"
  );
  const signupActivities = mockActivities.filter((a) => a.type === "signup");
  const meetupActivities = mockActivities.filter((a) => a.type === "meetup");

  return (
    <section className="py-12">
      <div className="container mx-auto max-w-7xl px-4">
        <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
          🌟 실시간 활동
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Traveling Now */}
          <Card className="group transition-shadow hover:shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-cyan-600">
                  <Plane className="h-4 w-4" />
                </div>
                지금 여행 중
                <span className="ml-auto rounded-full bg-cyan-100 px-2.5 py-0.5 text-sm font-semibold text-cyan-700">
                  {mockStats.travelingNow}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {travelingActivities.slice(0, 4).map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-2 text-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs">
                    👤
                  </span>
                  <span className="text-muted-foreground">
                    @{activity.userName}
                  </span>
                  <span className="text-muted-foreground">→</span>
                  <span className="font-medium">{activity.cityName}</span>
                </div>
              ))}
              <Link
                href="/travelers"
                className="mt-2 flex items-center gap-1 text-sm text-primary hover:underline"
              >
                전체 보기
                <ChevronRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>

          {/* New Members */}
          <Card className="group transition-shadow hover:shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <UserPlus className="h-4 w-4" />
                </div>
                신규 회원
                <span className="ml-auto rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-semibold text-green-700">
                  {mockStats.newMembersThisMonth}/월
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {signupActivities.slice(0, 3).map((activity, index) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-2 text-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs">
                    👋
                  </span>
                  <span className="font-medium">@{activity.userName}</span>
                  <span className="text-muted-foreground">님이 가입했어요</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {index === 0 ? "2분 전" : index === 1 ? "8분 전" : "15분 전"}
                  </span>
                </div>
              ))}
              <Link
                href="/members"
                className="mt-2 flex items-center gap-1 text-sm text-primary hover:underline"
              >
                전체 보기
                <ChevronRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>

          {/* Upcoming Meetups */}
          <Card className="group transition-shadow hover:shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                  <Calendar className="h-4 w-4" />
                </div>
                다가오는 밋업
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {meetupActivities.slice(0, 2).map((activity) => (
                <div key={activity.id} className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">📅</span>
                    <span className="font-medium">{activity.date}</span>
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <span className="text-muted-foreground">📍</span>
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2 pl-6 text-muted-foreground">
                    <span>👥</span>
                    <span>{activity.participants}명 참여 예정</span>
                  </div>
                </div>
              ))}
              <Link
                href="/meetups"
                className="mt-2 flex items-center gap-1 text-sm text-primary hover:underline"
              >
                전체 보기
                <ChevronRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
