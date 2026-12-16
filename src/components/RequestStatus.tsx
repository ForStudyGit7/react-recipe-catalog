interface RequestStatusProps {
  isLoading: boolean;
  error: string | null;
  isEmpty: boolean;
  onRetry: () => void;
}

export default function RequestStatus({
  isLoading,
  error,
  isEmpty,
  onRetry,
}: RequestStatusProps) {
  if (isLoading) {
    return (
      <div className="request-state" role="status" aria-live="polite">
        <span className="loading-spinner" aria-hidden="true" />
        <p>Finding recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="request-state request-state--error" role="alert">
        <p>{error}</p>
        <button
          className="button button--primary"
          type="button"
          onClick={onRetry}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="request-state" role="status">
        <p>No recipes found.</p>
        <span>Try another search or clear the difficulty filter.</span>
      </div>
    );
  }

  return null;
}
