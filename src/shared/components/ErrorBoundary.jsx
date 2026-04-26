import React from "react";
import { ApiError } from "@/lib/apiError";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, info) {
    console.error("🔥 UI CRASH:", error, info);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      const error = this.state.error;

      const isApiError = error instanceof ApiError;

      return (
        <div className="h-screen flex flex-col items-center justify-center text-white bg-black px-4 text-center">
          <h1 className="text-xl mb-2">Something went wrong</h1>

          <p className="text-white/60 text-sm max-w-md">
            {isApiError
              ? error.message
              : error?.message || "Unexpected error occurred"}
          </p>

          <div className="flex gap-3 mt-4">
            <button
              className="px-4 py-2 bg-white text-black"
              onClick={this.handleReset}
            >
              Try again
            </button>

            <button
              className="px-4 py-2 border border-white text-white"
              onClick={() => window.location.reload()}
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
