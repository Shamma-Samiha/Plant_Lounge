import React, { Component } from "react";
import HomePage from "./HomePage";
import { CustomThemeProvider } from "./ThemeContext";
import ErrorBoundary from "./ErrorBoundary";

export default class App extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <CustomThemeProvider>
        <ErrorBoundary>
          <div className="center">
            <HomePage />
          </div>
        </ErrorBoundary>
      </CustomThemeProvider>
    );
  }
}