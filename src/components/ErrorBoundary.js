import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="wrap">
        <h1 className="page">Something went wrong</h1>
        <p><a href="/">Reload the home page</a></p>
      </div>
    );
  }
}
