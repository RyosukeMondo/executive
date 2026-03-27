import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '60vh',
          padding: '20px',
        }}>
          <div style={{
            background: '#0f1c2e',
            border: '1px solid #1e3a5f',
            borderRadius: '16px',
            padding: '48px',
            maxWidth: '480px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '28px', marginBottom: '16px' }}>
              予期しないエラーが発生しました
            </div>
            <p style={{ color: '#94a3b8', marginBottom: '24px', lineHeight: 1.6 }}>
              申し訳ございません。ページを再読み込みするか、下のボタンをお試しください。
            </p>
            <button
              onClick={this.handleRetry}
              style={{
                padding: '12px 24px',
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: "'Noto Sans JP', system-ui, sans-serif",
              }}
            >
              もう一度試す
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
