'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export default function ShowcasePage() {
  return (
    <main className="container mx-auto px-4 py-10 md:py-12 lg:py-16">
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold">UI Components Showcase</h1>
          <p className="text-muted-foreground">
            shadcn/ui를 활용한 재사용 가능한 컴포넌트들
          </p>
        </div>

        <Tabs defaultValue="buttons" className="w-full">
          <TabsList className="mx-auto grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="buttons">Buttons & Inputs</TabsTrigger>
            <TabsTrigger value="cards">Cards & Layouts</TabsTrigger>
            <TabsTrigger value="overlays">Overlays</TabsTrigger>
          </TabsList>

          {/* Buttons & Inputs 탭 */}
          <TabsContent value="buttons" className="space-y-8">
            {/* Buttons */}
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>다양한 버튼 스타일</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-4">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button variant="destructive">Destructive</Button>
              </CardContent>
            </Card>

            {/* Button Sizes */}
            <Card>
              <CardHeader>
                <CardTitle>Button Sizes</CardTitle>
                <CardDescription>다양한 크기의 버튼</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">⭐</Button>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card>
              <CardHeader>
                <CardTitle>Badges</CardTitle>
                <CardDescription>다양한 뱃지 스타일</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-4">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
              </CardContent>
            </Card>

            {/* Input */}
            <Card>
              <CardHeader>
                <CardTitle>Input Fields</CardTitle>
                <CardDescription>텍스트 입력 필드</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="이메일을 입력하세요"
                  type="email"
                  className="max-w-md"
                />
                <Input
                  placeholder="비밀번호"
                  type="password"
                  className="max-w-md"
                />
                <Input placeholder="비활성화됨" disabled className="max-w-md" />
              </CardContent>
            </Card>

            {/* Textarea */}
            <Card>
              <CardHeader>
                <CardTitle>Textarea</CardTitle>
                <CardDescription>여러 줄 텍스트 입력</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="메시지를 입력하세요..."
                  rows={4}
                  className="max-w-2xl"
                />
              </CardContent>
            </Card>

            {/* Select */}
            <Card>
              <CardHeader>
                <CardTitle>Select</CardTitle>
                <CardDescription>드롭다운 선택</CardDescription>
              </CardHeader>
              <CardContent>
                <Select>
                  <SelectTrigger className="w-full max-w-sm">
                    <SelectValue placeholder="옵션을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="option1">옵션 1</SelectItem>
                    <SelectItem value="option2">옵션 2</SelectItem>
                    <SelectItem value="option3">옵션 3</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cards & Layouts 탭 */}
          <TabsContent value="cards" className="space-y-8">
            {/* Cards */}
            <Card>
              <CardHeader>
                <CardTitle>Card Component</CardTitle>
                <CardDescription>
                  카드는 콘텐츠를 그룹화하는 컨테이너입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>카드 1</CardTitle>
                      <CardDescription>카드 설명</CardDescription>
                    </CardHeader>
                    <CardContent>카드 내용이 여기에 들어갑니다.</CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>카드 2</CardTitle>
                      <CardDescription>카드 설명</CardDescription>
                    </CardHeader>
                    <CardContent>카드 내용이 여기에 들어갑니다.</CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Avatar */}
            <Card>
              <CardHeader>
                <CardTitle>Avatars</CardTitle>
                <CardDescription>사용자 아바타</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4">
                <Avatar>
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>XY</AvatarFallback>
                </Avatar>
              </CardContent>
            </Card>

            {/* Separator */}
            <Card>
              <CardHeader>
                <CardTitle>Separator</CardTitle>
                <CardDescription>구분선</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm">위 콘텐츠</p>
                  <Separator className="my-4" />
                  <p className="text-sm">아래 콘텐츠</p>
                </div>
                <div className="flex h-5 items-center space-x-4 text-sm">
                  <div>항목 1</div>
                  <Separator orientation="vertical" />
                  <div>항목 2</div>
                  <Separator orientation="vertical" />
                  <div>항목 3</div>
                </div>
              </CardContent>
            </Card>

            {/* Accordion */}
            <Card>
              <CardHeader>
                <CardTitle>Accordion</CardTitle>
                <CardDescription>접을 수 있는 콘텐츠</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>접을 수 있나요?</AccordionTrigger>
                    <AccordionContent>
                      네, 접을 수 있습니다. 클릭하여 내용을 확장하거나 축소할 수
                      있습니다.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>스타일링이 가능한가요?</AccordionTrigger>
                    <AccordionContent>
                      네, Tailwind CSS를 사용하여 완전히 커스터마이징할 수
                      있습니다.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>애니메이션이 있나요?</AccordionTrigger>
                    <AccordionContent>
                      네, 부드러운 전환 애니메이션이 기본으로 제공됩니다.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Overlays 탭 */}
          <TabsContent value="overlays" className="space-y-8">
            {/* Dialog */}
            <Card>
              <CardHeader>
                <CardTitle>Dialog</CardTitle>
                <CardDescription>모달 대화상자</CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>Dialog 열기</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Dialog 제목</DialogTitle>
                      <DialogDescription>
                        이것은 Dialog의 설명입니다. 여기에 추가 정보를 작성할 수
                        있습니다.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input placeholder="입력 필드" className="max-w-md" />
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">취소</Button>
                        <Button>확인</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Sheet */}
            <Card>
              <CardHeader>
                <CardTitle>Sheet</CardTitle>
                <CardDescription>사이드 슬라이드 패널</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-4">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline">왼쪽에서 열기</Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <SheetHeader>
                      <SheetTitle>Sheet 제목</SheetTitle>
                      <SheetDescription>
                        왼쪽에서 슬라이드되는 Sheet입니다.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="mt-4">
                      <p className="text-muted-foreground text-sm">
                        Sheet 내용이 여기에 들어갑니다.
                      </p>
                    </div>
                  </SheetContent>
                </Sheet>

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline">오른쪽에서 열기</Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                    <SheetHeader>
                      <SheetTitle>Sheet 제목</SheetTitle>
                      <SheetDescription>
                        오른쪽에서 슬라이드되는 Sheet입니다.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="mt-4">
                      <p className="text-muted-foreground text-sm">
                        Sheet 내용이 여기에 들어갑니다.
                      </p>
                    </div>
                  </SheetContent>
                </Sheet>
              </CardContent>
            </Card>

            {/* Tabs Nested Example */}
            <Card>
              <CardHeader>
                <CardTitle>Tabs (Nested)</CardTitle>
                <CardDescription>탭 컴포넌트 예제</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="tab1" className="w-full">
                  <TabsList>
                    <TabsTrigger value="tab1">탭 1</TabsTrigger>
                    <TabsTrigger value="tab2">탭 2</TabsTrigger>
                    <TabsTrigger value="tab3">탭 3</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1" className="mt-4">
                    <p className="text-muted-foreground text-sm">
                      첫 번째 탭의 내용입니다.
                    </p>
                  </TabsContent>
                  <TabsContent value="tab2" className="mt-4">
                    <p className="text-muted-foreground text-sm">
                      두 번째 탭의 내용입니다.
                    </p>
                  </TabsContent>
                  <TabsContent value="tab3" className="mt-4">
                    <p className="text-muted-foreground text-sm">
                      세 번째 탭의 내용입니다.
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
