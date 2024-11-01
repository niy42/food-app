export enum AuthRoutes {
  root = "/auth",
  signup = `${AuthRoutes.root}/register`,
  login = `${AuthRoutes.root}/login`,
  verifyEmail = `${AuthRoutes.root}/verify-email`,
  createPantry = `${AuthRoutes.root}/create-pantry`,
  reviewPantry = `${AuthRoutes.root}/pantry-review`,
  resetPassword = `${AuthRoutes.root}/reset-password`,
  confirmPassword = `${AuthRoutes.root}/confirm-password`,
  profileSetup = `${AuthRoutes.root}/profile-setup`,
  inviteMembers = `${AuthRoutes.root}/invite-members`,
  paymentType = `${AuthRoutes.root}/payment-type`,
  deliveryDetails = `${AuthRoutes.root}/delivery-details`,
}