const STORAGE_KEY = "sweet-salty-demo-user";

export type DemoUser = {
  id: string;
  email: string;
  fullName?: string;
};

const generateId = () => `demo-${crypto.randomUUID()}`;

export const getDemoUser = (): DemoUser | null => {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoUser;
  } catch {
    return null;
  }
};

export const setDemoUser = (user: DemoUser) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
};

export const clearDemoUser = () => {
  window.localStorage.removeItem(STORAGE_KEY);
};

export const demoRegister = ({
  email,
  fullName,
}: {
  email: string;
  fullName?: string;
}) => {
  const user = { id: generateId(), email, fullName };
  return setDemoUser(user);
};

export const demoLogin = ({ email }: { email: string }) => {
  const existing = getDemoUser();
  if (existing && existing.email === email) {
    return existing;
  }
  return null;
};
