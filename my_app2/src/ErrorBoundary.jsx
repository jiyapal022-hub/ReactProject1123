 import React, { Component } from 'react';
 class ErrorBoundary extends Component {
    constructor(props) {
        super(props);// Initialize state to track if an error has occurred
        this.state = { hasError: false };// This method is called when a child component throws an error
    }// It receives the error and additional info about the error


    componentDidCatch(error, info) {
        // Update state to indicate that an error has occurred
        this.setState({ hasError: true });// You can also log the error to an error reporting service here
        console.error("ErrorBoundary caught an error", error, info);
    }// Render method to display fallback UI if an error has occurred

    render() {
        // If an error has occurred, render a fallback UI
        if (this.state.hasError) {
            return <h1>Something went wrong.</h1>;
        }
        // Otherwise, render the child components as usual
        return this.props.children;
    }// This component can be used to wrap any part of the application where you want to catch errors and display a fallback UI
}
export default ErrorBoundary;// In this example, if MyComponent throws an error, the ErrorBoundary will catch it and display "Something went wrong." instead of crashing the entire application.