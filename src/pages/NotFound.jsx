import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-28 text-center space-y-5">
      <p className="text-xs font-mono-tabular uppercase tracking-[0.2em] text-[var(--accent)]">
        404 · Page Not Found
      </p>
      <h1 className="font-editorial text-4xl sm:text-5xl text-[var(--text-primary)]">
        The requested page does not exist.
      </h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Return to the main portfolio to explore Vikas Kumar&apos;s market focus and journey.
      </p>
      <div className="pt-2">
        <Button to="/" variant="primary">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Button>
      </div>
    </main>
  );
}
