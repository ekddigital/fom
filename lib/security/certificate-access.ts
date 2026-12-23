/** Who may see or manage certificates. Anyone can self-register, so a session alone is not enough. */

const STAFF_ROLES = ["MINISTRY_LEADER", "ADMIN", "SUPER_ADMIN"];
const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"];

type Viewer = { id?: string; email?: string | null; role?: string | null };
type Owned = { issuedTo?: string | null; recipientEmail?: string | null };

export const isCertificateStaff = (role?: string | null): boolean =>
  !!role && STAFF_ROLES.includes(role);

export const isCertificateAdmin = (role?: string | null): boolean =>
  !!role && ADMIN_ROLES.includes(role);

export function canReadCertificate(user: Viewer, certificate: Owned): boolean {
  if (isCertificateStaff(user.role)) return true;
  if (user.id && certificate.issuedTo === user.id) return true;
  const email = user.email?.trim().toLowerCase();
  return !!email && certificate.recipientEmail?.trim().toLowerCase() === email;
}
