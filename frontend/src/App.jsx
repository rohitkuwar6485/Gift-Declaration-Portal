import { useState, useContext } from 'react'
import { AuthContext } from './context/AuthContext'
import AppRoutes from './routes/AppRoutes'
import Loader from './components/Loader';

function App() {
  const { loading } = useContext(AuthContext);

  if (loading) {
    return <Loader />;
  }
  
  return (
    <>
      <AppRoutes />
    </>
  )
}

export default App
