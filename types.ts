
export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children?: MenuItem[];
}

export interface User {
  id: string;
  username: string;
  role: string;
  avatar: string;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  trend: number;
  icon: string;
  color: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
}
