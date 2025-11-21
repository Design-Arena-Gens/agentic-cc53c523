"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabaseClient";
import { clearDemoUser, getDemoUser, DemoUser } from "@/utils/demoAuth";

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
  setDemoUser: (params: { id: string; email: string; fullName?: string }) => void;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  session: null,
  loading: true,
  signOut: async () => undefined,
  setDemoUser: () => undefined,
});

const mapDemoUserToUser = (demo: DemoUser): User =>
  ({
    id: demo.id,
    app_metadata: {},
    user_metadata: { full_name: demo.fullName },
    aud: "authenticated",
    created_at: new Date().toISOString(),
    identities: [],
    factors: [],
    email: demo.email,
    phone: "",
    role: "authenticated",
    updated_at: new Date().toISOString(),
  }) as User;

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    if (!isSupabaseConfigured) {
      const demoUser = getDemoUser();
      return demoUser ? mapDemoUserToUser(demoUser) : null;
    }
    return null;
  });
  const setDemoUserHandler = useCallback<AuthContextValue["setDemoUser"]>(
    ({ id, email, fullName }) => {
      setUser(mapDemoUserToUser({ id, email, fullName }));
    },
    []
  );

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      clearDemoUser();
      setUser(null);
    }
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      loading,
      signOut,
      setDemoUser: setDemoUserHandler,
    }),
    [loading, session, setDemoUserHandler, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
