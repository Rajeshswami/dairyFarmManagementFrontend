import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';

const Login = lazy(() => import('./pages/Login/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const Customers = lazy(() => import('./pages/Customers/Customers'));
const Animals = lazy(() => import('./pages/Animals/Animal'));
const MilkProduction = lazy(
  () => import('./pages/MilkProduction/MilkProduction'),
);
const MilkDelivery = lazy(
  () => import('./pages/MilkDelivery/MilkDelivery'),
);
const Bills = lazy(() => import('./pages/Bills/Bills'));
const Payments = lazy(() => import('./pages/Payments/Payments'));
const Reports = lazy(() => import('./pages/Reports/Reports'));

function PageLoader() {
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/animals" element={<Animals />} />
            <Route
              path="/milk-production"
              element={<MilkProduction />}
            />
            <Route
              path="/milk-delivery"
              element={<MilkDelivery />}
            />
            <Route path="/bills" element={<Bills />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
