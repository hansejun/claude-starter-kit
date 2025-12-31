import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* 그라디언트 배경 */}
      <div className="from-primary/20 via-secondary/20 to-primary/20 absolute inset-0 -z-10 bg-gradient-to-r" />

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            지금 바로 시작하세요
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            최신 기술 스택으로 프로젝트를 빠르게 시작하고, 더 중요한 것에
            집중하세요
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Input
              type="email"
              placeholder="이메일을 입력하세요"
              className="max-w-xs"
            />
            <Button size="lg" className="gap-2">
              무료로 시작하기
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-muted-foreground mt-4 text-sm">
            신용카드 필요 없음 • 언제든지 취소 가능
          </p>
        </div>
      </div>
    </section>
  );
}
