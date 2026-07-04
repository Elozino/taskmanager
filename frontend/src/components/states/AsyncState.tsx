import { LuCircleAlert, LuInbox, LuRefreshCw } from "react-icons/lu";

type StateProps = {
  title?: string;
  description?: string;
  className?: string;
};

type ActionStateProps = StateProps & {
  actionLabel?: string;
  onAction?: () => void;
};

const stateShell =
  "flex min-h-64 flex-col items-center justify-center rounded-lg border border-black/5 bg-white/80 px-6 py-12 text-center shadow-sm shadow-black/5 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/20";

export const LoadingState = ({
  title = "Loading",
  description = "Fetching the latest workspace data.",
  className = "",
}: StateProps) => {
  return (
    <div className={`${stateShell} ${className}`}>
      <div className="relative size-12">
        <div className="absolute inset-0 rounded-full border-4 border-primary/15" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />
      </div>
      <h3 className="mt-5 text-base font-extrabold text-ink dark:text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm font-medium text-ink/50 dark:text-white/50">
        {description}
      </p>
    </div>
  );
};

export const ErrorState = ({
  title = "Something went wrong",
  description = "We could not load this data. Please try again.",
  actionLabel = "Try Again",
  onAction,
  className = "",
}: ActionStateProps) => {
  return (
    <div className={`${stateShell} ${className}`}>
      <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <LuCircleAlert size={24} />
      </div>
      <h3 className="mt-5 text-base font-extrabold text-ink dark:text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm font-medium text-ink/50 dark:text-white/50">
        {description}
      </p>
      {onAction && (
        <button className="card-btn mt-5" onClick={onAction}>
          <LuRefreshCw size={16} />
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export const EmptyState = ({
  title = "Nothing here yet",
  description = "When data is available, it will show up here.",
  actionLabel,
  onAction,
  className = "",
}: ActionStateProps) => {
  return (
    <div className={`${stateShell} ${className}`}>
      <div className="flex size-12 items-center justify-center rounded-lg bg-tealcore/10 text-tealcore">
        <LuInbox size={24} />
      </div>
      <h3 className="mt-5 text-base font-extrabold text-ink dark:text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm font-medium text-ink/50 dark:text-white/50">
        {description}
      </p>
      {onAction && actionLabel && (
        <button className="card-btn mt-5" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};
