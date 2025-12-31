import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background w-full border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold">Starter Kit</h3>
            <p className="text-muted-foreground text-sm">
              빠르고 현대적인 웹 개발을 위한 시작점
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">제품</h4>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-foreground">
                  기능
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground">
                  가격
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground">
                  문서
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">회사</h4>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-foreground">
                  소개
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground">
                  블로그
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground">
                  채용
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">팔로우</h4>
            <div className="flex gap-4">
              <Link
                href="https://github.com"
                className="text-muted-foreground hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com"
                className="text-muted-foreground hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com"
                className="text-muted-foreground hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="text-muted-foreground mt-8 border-t pt-8 text-center text-sm">
          © {currentYear} Starter Kit. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
