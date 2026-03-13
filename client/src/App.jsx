import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import AppRoutes from './routes/AppRoutes.jsx';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider } from 'ag-grid-react';
import { refreshToken, selectIsAuthenticated } from './store/slices/authSlice';
import { useSelector } from 'react-redux';
import './App.css'

function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const modules = [AllCommunityModule];

  useEffect(() => {
    // Attempt to refresh token on app load if user is authenticated
    // Only run once when component mounts
    if (isAuthenticated) {
      dispatch(refreshToken());
    }
  }, [dispatch, isAuthenticated]);

  return (
    <>
      <AgGridProvider modules={modules}>
        <AppRoutes />
      </AgGridProvider>
    </>
  )
}

export default App
