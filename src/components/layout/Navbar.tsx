import { Link } from 'react-router-dom';
import { SearchCheck } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { ROUTES } from '@/constants/routes';

export function Navbar() {
  return (
    <header className="border-border bg-card/50 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to={ROUTES.home} className="flex items-center gap-2">
          <SearchCheck className="text-primary size-6" />
          <span className="text-foreground text-lg font-semibold">
            SEO Analyzer
          </span>
        </Link>
      </Container>
    </header>
  );
}
