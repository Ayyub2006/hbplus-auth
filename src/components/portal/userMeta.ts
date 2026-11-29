/** Reads the role only if the user object has one; never invents it. */
export function displayRole(user: object): string | null {
  const role = (user as { role?: unknown }).role;
  if (role === 'admin') return 'Admin';
  if (role === 'employee') return 'Employee';
  return null;
}