import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import {
  PREVIEW,
  PREVIEW_USER_ID,
  endPreviewSession,
  isPreviewSessionActive,
  subscribePreviewSession,
} from '@/lib/dev/preview';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // preview: sessão sintética só para os guards de rota deixarem passar.
    // Não há token: nenhuma chamada autenticada ao Supabase funcionaria — por
    // isso os hooks também devolvem dados de demonstração no modo preview.
    // Ela só existe depois que o botão ENTRAR chama startPreviewSession(); antes
    // disso a raiz mostra a landing e /login é alcançável, como para um visitante.
    if (PREVIEW) {
      const sync = () =>
        setSession(
          isPreviewSessionActive()
            ? ({ user: { id: PREVIEW_USER_ID } } as unknown as Session)
            : null,
        );
      sync();
      setLoading(false);
      return subscribePreviewSession(sync);
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    if (PREVIEW) {
      endPreviewSession();
      return;
    }
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
