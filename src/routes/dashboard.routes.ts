export enum DashboardRoutes {
  root = "/dashboard",
  menu = `${DashboardRoutes.root}/menu`,
  teams = `${DashboardRoutes.root}/teams`,
  orders = `${DashboardRoutes.root}/orders`,
  orderDetails = `${DashboardRoutes.orders}/details`,
  checkout = `${DashboardRoutes.root}/checkout`,
  settings = `${DashboardRoutes.root}/settings`,
  settingProfile = `${DashboardRoutes.settings}/profile`,
}
