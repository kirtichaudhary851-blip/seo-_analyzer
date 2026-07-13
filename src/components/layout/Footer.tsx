import { Container } from '@/components/layout/Container';

export function Footer() {
  return (
    <footer className="border-border border-t py-6">
      <Container>
        <p className="text-muted-foreground text-center text-sm">
          &copy; {new Date().getFullYear()} SEO Analyzer. Built for on-page SEO
          audits.
        </p>
      </Container>
    </footer>
  );
}
