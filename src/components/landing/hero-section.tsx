import { Button } from '@/components/ui/button';
import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* 그라디언트 배경 */}
      <div className="from-primary/10 via-secondary/10 to-background absolute inset-0 -z-10 bg-gradient-to-br" />

      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            빠르게 시작하는
            <span className="from-primary to-secondary bg-gradient-to-r bg-clip-text text-transparent">
              {' '}
              웹 개발{' '}
            </span>
            환경
          </h1>

          <p className="text-muted-foreground mb-8 text-lg md:text-xl">
            Next.js 15, TailwindCSS v4, shadcn/ui로 구성된 현대적인 스타터 키트.
            프로젝트를 빠르게 시작하고 생산성을 높이세요.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2">
              시작하기
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            </Button>
          </div>

          <div className="text-muted-foreground mt-12 flex flex-wrap justify-center gap-8 text-sm">
            <div>
              <span className="text-foreground font-semibold">Next.js 15</span>{' '}
              App Router
            </div>
            <div>
              <span className="text-foreground font-semibold">
                TailwindCSS v4
              </span>{' '}
              최신 버전
            </div>
            <div>
              <span className="text-foreground font-semibold">shadcn/ui</span>{' '}
              컴포넌트
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
