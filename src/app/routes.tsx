import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { ReaderCatalog } from "./pages/reader/Catalog";
import { ReaderReservations } from "./pages/reader/Reservations";
import { ManagerUsers } from "./pages/manager/Users";
import { ManagerLoans } from "./pages/manager/Loans";
import { ManagerReturns } from "./pages/manager/Returns";
import { ManagerReservations } from "./pages/manager/Reservations";
import { ManagerCatalog } from "./pages/manager/Catalog";
import { ManagerUserHistory } from "./pages/manager/UserHistory";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "lecteur/catalogue", Component: ReaderCatalog },
      { path: "lecteur/reservations", Component: ReaderReservations },
      { path: "gestionnaire/usagers", Component: ManagerUsers },
      { path: "gestionnaire/prets", Component: ManagerLoans },
      { path: "gestionnaire/retours", Component: ManagerReturns },
      { path: "gestionnaire/reservations", Component: ManagerReservations },
      { path: "gestionnaire/catalogue", Component: ManagerCatalog },
      { path: "gestionnaire/usagers/:userId/historique", Component: ManagerUserHistory },
      { path: "*", Component: NotFound },
    ],
  },
]);
