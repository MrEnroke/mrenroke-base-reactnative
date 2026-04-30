import { createContext, useContext } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUri?: string;
}

interface UserContextValue {
  user: User | null;
  setUser: (user: User | null) => void;
}

export const UserContext = createContext<UserContextValue>({
  user: null,
  setUser: () => {},
});

export function useUser() {
  return useContext(UserContext);
}
