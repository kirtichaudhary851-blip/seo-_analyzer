import axios from 'axios';

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      const data = error.response.data as { message?: string } | undefined;
      return (
        data?.message ??
        `The server responded with an error (${error.response.status}). Please try again.`
      );
    }
    if (error.request) {
      return 'Unable to reach the server. Check your connection and try again.';
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Something went wrong while analyzing the website. Please try again.';
}
