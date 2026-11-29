import { Dashboard } from "./Dashboard";
import EHRPage from "./EHRPage";
import { ConsultationsPage } from "./ConsultationsPage";
import { NavigationPage } from "./NavigationConfig";

interface PageRouterProps {
  currentPage: NavigationPage;
}

export function PageRouter({ currentPage }: PageRouterProps) {
  switch (currentPage) {
    case "dashboard":
      return <Dashboard />;
    case "consultations":
      return <ConsultationsPage />;
    case "ehr":
      return <EHRPage />;
    default:
      return <Dashboard />;
  }
}