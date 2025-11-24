import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { ErrorProvider } from "./context/ErrorContext";
import GlobalErrorHandler from "./components/shared/GlobalErrorHandler";
import ErrorBoundary from "./components/shared/ErrorBoundary";

function App() {
  return (
    <div className="App">
      <ErrorProvider>
        <AuthProvider>
          <Router>
            <ErrorBoundary>
              <GlobalErrorHandler />
              <AppRoutes />
            </ErrorBoundary>
          </Router>
        </AuthProvider>
      </ErrorProvider>
    </div>
  );
}

export default App;
