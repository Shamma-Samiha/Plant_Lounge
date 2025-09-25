import React, { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("App crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
          color: "#fff",
          fontFamily: 'Roboto, Helvetica, Arial, sans-serif'
        }}>
          <div style={{ textAlign: "center" }}>
            <h1 style={{ margin: 0 }}>Something went wrong</h1>
            <p style={{ opacity: 0.9 }}>Please check the browser console for details.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}


