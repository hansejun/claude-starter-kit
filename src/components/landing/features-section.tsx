import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Palette, Shield, Code, Layers, Rocket } from 'lucide-react';
import { Feature } from '@/types';

const features: Feature[] = [
  {
    icon: Zap,
    title: '빠른 성능',
    description:
      'Next.js 15의 최신 최적화 기술로 초고속 로딩 속도를 경험하세요.',
  },
  {
    icon: Palette,
    title: '아름다운 디자인',
    description:
      'TailwindCSS v4와 shadcn/ui로 구성된 현대적이고 세련된 UI 컴포넌트.',
  },
  {
    icon: Shield,
    title: '타입 안전성',
    description: 'TypeScript로 작성되어 개발 과정에서 오류를 미리 방지합니다.',
  },
  {
    icon: Code,
    title: '개발자 경험',
    description:
      'ESLint, Prettier, Husky로 일관된 코드 품질과 협업 환경을 제공합니다.',
  },
  {
    icon: Layers,
    title: '컴포넌트 라이브러리',
    description:
      '재사용 가능한 shadcn/ui 컴포넌트로 빠르게 UI를 구성할 수 있습니다.',
  },
  {
    icon: Rocket,
    title: '빠른 시작',
    description: '모든 설정이 완료된 상태로 즉시 개발을 시작할 수 있습니다.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-muted/50 w-full py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">주요 기능</h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            현대적인 웹 개발에 필요한 모든 것이 준비되어 있습니다
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="bg-primary/10 mb-2 flex h-12 w-12 items-center justify-center rounded-lg">
                    <Icon className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
