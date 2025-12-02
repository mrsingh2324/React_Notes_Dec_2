import React from "react";

/**
 * Classic class component to demonstrate lifecycle methods in error handling.
 * componentDidCatch + getDerivedStateFromError showcase graceful fallbacks.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? "Unknown error" };
  }

  componentDidCatch(error, info) {
    // In real-life you might log to Sentry or similar tool.
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-3xl border border-rose-500/50 bg-rose-500/10 p-6 text-rose-300">
          <h2 className="text-xl font-semibold">Something went wrong.</h2>
          <p className="text-sm">{this.state.message}</p>
          <button
            className="mt-4 rounded-full border border-rose-400 px-4 py-2 text-xs text-rose-200"
            onClick={() => this.setState({ hasError: false, message: "" })}
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
