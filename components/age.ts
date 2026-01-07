/**
 * Returns the age in years given a birth date.
 * Defaults to 4 May 1999 as requested.
 */
export function getAge(birthDate: Date = new Date("1999-05-04")): number {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export default getAge;
