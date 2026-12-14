import { Session } from "@supabase/supabase-js";
import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type authType = {
  session: Session | null;
  loading: boolean;
  profile: any;
  isAdmin: boolean;
};

const AuthContext = createContext<authType>({
  session: null,
  loading: true,
  profile: null,
  isAdmin: false,
});

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setSessionChecked(true);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
        setSessionChecked(true);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const userId = session?.user.id ?? null;

  // load the profile whenever the logged in user changes
  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setProfileUserId(null);
      return;
    }

    let cancelled = false;
    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
      .then(({ data }) => {
        if (cancelled) return;
        setProfile(data || null);
        setProfileUserId(userId);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // stay in loading until the profile of the current user is in,
  // otherwise an admin would be treated like a normal user for a moment
  const loading = !sessionChecked || (userId !== null && profileUserId !== userId);

  return (
    <AuthContext.Provider value={{ session, loading, profile, isAdmin: profile?.group === "ADMIN" }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);
