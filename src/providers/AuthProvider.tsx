import { Session } from "@supabase/supabase-js";
import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type authType = {
    session: Session | null,
    loading: boolean
}

const AuthContext = createContext<authType>({
    session: null,
    loading: true
})

const AuthProvider = ({ children }: PropsWithChildren) => {
    const [session, setSession] = useState<Session | null>(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchSesssion = async () => {
            const { data } = await supabase.auth.getSession();
            setSession(data.session)
            setLoading(false)
        }
        fetchSesssion()
        supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });
    }, [])
    return (
        <AuthContext.Provider value={{ session, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);