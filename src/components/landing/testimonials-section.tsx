import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Testimonial } from '@/types';
import { Star } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    name: '김철수',
    role: '프론트엔드 개발자',
    content:
      '이 스타터 키트 덕분에 프로젝트 설정 시간을 크게 줄일 수 있었습니다. 모든 설정이 완벽하게 구성되어 있어요!',
    rating: 5,
  },
  {
    name: '이영희',
    role: 'UI/UX 디자이너',
    content:
      'shadcn/ui 컴포넌트가 정말 아름답고 커스터마이징하기 쉬워요. 디자인 시스템 구축이 훨씬 수월해졌습니다.',
    rating: 5,
  },
  {
    name: '박민수',
    role: '풀스택 개발자',
    content:
      'Next.js 15의 최신 기능과 TailwindCSS v4를 바로 사용할 수 있어서 좋습니다. 생산성이 2배는 올라간 것 같아요.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="w-full py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            개발자들의 평가
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            실제 사용자들이 경험한 Starter Kit의 장점
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-muted-foreground text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
