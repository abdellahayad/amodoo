import {Component} from "react";
 

export default class ErrorBoundary extends Component{
    state = { error: null };
    static getDerivedStateFromError(error) {
      return { error };
    }
    componentDidCatch(error, info) {
      console.error("Caught:", error.message, info.componentStack);
    }
    reset = () => this.setState({ error: null });
    render() {
      if (this.state.error) {
        return (
          <div role="alert" className="p-6">
            <h2>Something went wrong</h2>
            <pre className="my-2 text-xs whitespace-pre-wrap">
              {this.state.error.message}
            </pre>
            <button className="cursor-pointer rounded-xl border border-border bg-card px-3 py-1.5 text-card-foreground hover:bg-accent" onClick={this.reset}>
              Try again
            </button>
          </div>
        );
      }
      return this.props.children;
    }
 }
