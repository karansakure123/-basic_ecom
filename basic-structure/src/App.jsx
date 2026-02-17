import AppRoutes from './routes/AppRoutes.jsx'
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider } from 'ag-grid-react';
import './App.css'

function App() {
    const modules = [AllCommunityModule];
  return (
    <>
        <AgGridProvider modules={modules}>
            <AppRoutes />
        </AgGridProvider>
    </>
  )
}

export default App
