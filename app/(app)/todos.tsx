import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useTodos } from '@/lib/hooks/useTodos';
import { TodoCard } from '@/components/todos/TodoCard';
import { CreateTodoModal } from '@/components/todos/CreateTodoModal';
import { RewardToast } from '@/components/game/RewardToast';
import { MonoText } from '@/components/ui/MonoText';
import { Screen, EmptyState } from '@/components/ui/Screen';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import type { RewardResult } from '@/lib/game/types';
import { useScreenFocused } from '@/lib/ui/useScreenFocused';

export default function TodosScreen() {
  const focused = useScreenFocused();
  const { user } = useAuth();
  const { todos, loading, complete, create, remove } = useTodos(user?.id);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  async function handleComplete(todo: typeof todos[0]) {
    try {
      const result = await complete(todo);
      setLastReward(result.reward);
      if (result.newAchievements.length > 0) {
        const names = result.newAchievements.map(a => a.name).join(', ');
        showAlert('Conquista desbloqueada!', names);
      }
    } catch {
      showAlert('Erro', 'Nao foi possivel completar a tarefa. Tente novamente.');
    }
  }

  function handleDelete(todoId: string) {
    showConfirm({
      title: 'Remover tarefa?',
      confirmLabel: 'Remover',
      destructive: true,
      onConfirm: () => remove(todoId),
    });
  }

if (!focused) return null;

    if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <MonoText size="sm" tone="green">carregando…</MonoText>
      </View>
    );
  }

  return (
    <>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <Screen
        title="TAREFAS"
        meta={
          <Pressable onPress={() => setModalVisible(true)}>
            {({ pressed }) => (
              <View style={{
                backgroundColor: pressed ? theme.gold : 'transparent',
                borderWidth: 1, borderColor: theme.gold, borderRadius: 6,
                paddingHorizontal: 14, paddingVertical: 8,
              }}>
                <MonoText size="xs" style={{ color: pressed ? theme.onAccent : theme.gold }}>+ nova tarefa</MonoText>
              </View>
            )}
          </Pressable>
        }
      >
        {todos.length > 0 && (
          <MonoText size="xs" tone="faint" style={{ marginBottom: 16 }}>
            {todos.length} {todos.length === 1 ? 'pendente' : 'pendentes'}
          </MonoText>
        )}

        {todos.length === 0 ? (
          <EmptyState title="nenhuma tarefa pendente" hint="tarefas são avulsas e valem mais moedas que hábitos" />
        ) : (
          <FadeIn>
            {todos.map(todo => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onComplete={() => handleComplete(todo)}
                onDelete={() => handleDelete(todo.id)}
              />
            ))}
          </FadeIn>
        )}
      </Screen>

      <CreateTodoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={create}
      />
    </>
  );
}
