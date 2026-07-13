import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { urlFormSchema, type UrlFormValues } from '@/schemas/urlSchema';

interface UrlFormProps {
  isSubmitting: boolean;
  onSubmit: (url: string) => void;
}

export function UrlForm({ isSubmitting, onSubmit }: UrlFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UrlFormValues>({
    resolver: zodResolver(urlFormSchema),
    defaultValues: { url: '' },
  });

  const submit = handleSubmit((values) => onSubmit(values.url));

  return (
    <form onSubmit={submit} noValidate className="w-full space-y-3">
      <Label htmlFor="url">Website URL</Label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id="url"
          type="text"
          inputMode="url"
          placeholder="https://example.com"
          autoComplete="url"
          disabled={isSubmitting}
          aria-invalid={!!errors.url}
          className="h-11 flex-1 text-base"
          {...register('url')}
        />
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="h-11 px-6"
        >
          {isSubmitting ? (
            <Loader2 data-icon="inline-start" className="size-4 animate-spin" />
          ) : (
            <Search data-icon="inline-start" className="size-4" />
          )}
          {isSubmitting ? 'Analyzing Website...' : 'Analyze Website'}
        </Button>
      </div>
      {errors.url && (
        <p className="text-destructive text-sm">{errors.url.message}</p>
      )}
    </form>
  );
}
