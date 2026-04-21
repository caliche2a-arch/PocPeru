import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', border: '2px dashed #f59e0b', borderRadius: '8px', backgroundColor: '#fffbeb', color: '#b45309' }}>
          <h3>⚠️ Servicio No Disponible</h3>
          <p>Este microfrontend no está disponible en este momento.</p>
          <p style={{ fontSize: '0.85em', opacity: 0.8 }}>Detalles: {this.state.error && this.state.error.toString()}</p>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
