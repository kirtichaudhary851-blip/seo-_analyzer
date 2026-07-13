import { Lightbulb } from 'lucide-react';

interface RecommendationProps {
  text: string;
}

export function Recommendation({ text }: RecommendationProps) {
  return (
    <div className="bg-muted/60 text-muted-foreground flex gap-2 rounded-lg p-3 text-sm">
      <Lightbulb className="text-primary size-4 shrink-0" />
      <p>{text}</p>
    </div>
  );
}
