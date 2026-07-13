import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { HomePage } from '@/pages/Home/HomePage';
import { ReportPage } from '@/pages/Report/ReportPage';
import { ROUTES } from '@/constants/routes';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.report} element={<ReportPage />} />
      </Route>
    </Routes>
  );
}
