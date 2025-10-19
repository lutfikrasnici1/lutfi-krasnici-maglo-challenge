import {
  DashboardIcon,
  InvoicesIcon,
  SettingsIcon,
  TransactionsIcon,
  WalletsIcon,
} from "../components/common/icons";

export type Route = {
  path: string;
  title: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  onClick?: () => void;
};

export const routes: Route[] = [
  { path: "/", title: "Dashboard", icon: DashboardIcon },
  { path: "/transactions", title: "Transactions", icon: TransactionsIcon },
  { path: "/invoices", title: "Invoices", icon: InvoicesIcon },
  { path: "/wallets", title: "My Wallets", icon: WalletsIcon },
  { path: "/settings", title: "Settings", icon: SettingsIcon },
];
