export enum AuthRoutes {
  root = "/auth",
  signup = `${AuthRoutes.root}/register`,
  verifyEmail = `${AuthRoutes.root}/verify-email`,
  createPantry = `${AuthRoutes.root}/create-pantry`,
  reviewPantry = `${AuthRoutes.root}/pantry-review`,
}