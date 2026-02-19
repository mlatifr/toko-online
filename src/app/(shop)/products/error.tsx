'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCcw } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 rounded-full bg-red-50 p-3 text-red-600">
                <AlertCircle className="h-10 w-10" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-gray-900">Something went wrong!</h2>
            <p className="mb-8 max-w-md text-gray-600">
                We encountered an error while loading the products. This might be due to a connection issue with our servers.
            </p>
            <div className="flex gap-4">
                <Button
                    onClick={() => reset()}
                    className="flex items-center gap-2"
                >
                    <RefreshCcw className="h-4 w-4" />
                    Try again
                </Button>
                <Button
                    variant="outline"
                    onClick={() => window.location.href = '/'}
                >
                    Back to Home
                </Button>
            </div>
        </div>
    );
}
