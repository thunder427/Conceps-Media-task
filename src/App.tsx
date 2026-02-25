import { RouterProvider } from 'react-router-dom';
import { AppThemeProvider } from './context/ThemeContext';
import router from './routes';

function App() {
  return (
    <AppThemeProvider>
      <RouterProvider router={router} />
    </AppThemeProvider>
  );
}

export default App;
