import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { PREVIEW, PREVIEW_TODOS } from '@/lib/dev/preview';
import { completeTodo, CompleteTodoResult } from '@/lib/game/completion';
import { checkAndUnlockAchievements } from '@/lib/hooks/useAchievements';
import type { Todo, Difficulty, Achievement } from '@/lib/game/types';

interface TodosState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

interface UseTodosReturn extends TodosState {
  complete: (todo: Todo) => Promise<CompleteTodoResult & { newAchievements: Achievement[] }>;
  create: (name: string, difficulty: Difficulty) => Promise<void>;
  remove: (todoId: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useTodos(userId: string | undefined): UseTodosReturn {
  const [state, setState] = useState<TodosState>({ todos: [], loading: true, error: null });

  const fetchTodos = useCallback(async () => {
    if (!userId) return;
    if (PREVIEW) {
      setState({ todos: PREVIEW_TODOS, loading: false, error: null });
      return;
    }
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .eq('is_completed', false)
      .order('created_at', { ascending: false });

    if (error) {
      setState(s => ({ ...s, loading: false, error: error.message }));
      return;
    }
    setState({ todos: data as Todo[], loading: false, error: null });
  }, [userId]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const complete = useCallback(async (todo: Todo) => {
    if (!userId) return { reward: { coins: 0, xp: 0, streakBonus: false }, newAchievements: [] as Achievement[] };
    const result = await completeTodo(supabase, userId, todo.id, todo.difficulty);
    setState(s => ({ ...s, todos: s.todos.filter(t => t.id !== todo.id) }));
    const newAchievements = await checkAndUnlockAchievements(userId);
    return { ...result, newAchievements };
  }, [userId]);

  const create = useCallback(async (name: string, difficulty: Difficulty) => {
    if (!userId) return;
    await supabase.from('todos').insert({ user_id: userId, name, difficulty });
    await fetchTodos();
  }, [userId, fetchTodos]);

  const remove = useCallback(async (todoId: string) => {
    await supabase.from('todos').delete().eq('id', todoId);
    setState(s => ({ ...s, todos: s.todos.filter(t => t.id !== todoId) }));
  }, []);

  return { ...state, complete, create, remove, refresh: fetchTodos };
}
