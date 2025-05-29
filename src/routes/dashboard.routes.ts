export enum DashboardRoutes {
  root = "/dashboard",
  menu = `${DashboardRoutes.root}/menu`,
  teams = `${DashboardRoutes.root}/teams`,
  teamMembers = `${DashboardRoutes.root}/teams/member-details`,
  orders = `${DashboardRoutes.root}/orders`,
  orderDetails = `${DashboardRoutes.orders}`,
  checkout = `${DashboardRoutes.root}/checkout`,
  settings = `${DashboardRoutes.root}/settings`,
  settingProfile = `${DashboardRoutes.settings}/profile`,
  backtoPantry = `${DashboardRoutes.root}/back-to-pantry`,
  dashboardPantry = `${DashboardRoutes.root}/pantry`,
  dashboardPantryDetails = `${DashboardRoutes.dashboardPantry}/details`,
}
