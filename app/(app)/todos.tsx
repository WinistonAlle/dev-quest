import { useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useTodos } from '@/lib/hooks/useTodos';
import { TodoCard } from '@/components/todos/TodoCard';
import { CreateTodoModal } from '@/components/todos/CreateTodoModal';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import type { RewardResult } from '@/lib/game/types';

export default function TodosScreen() {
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

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0d0e16', alignItems: 'center', justifyContent: 'center' }}>
        <PixelText size="xs" style={{ color: '#ffd700' }}>CARREGANDO...</PixelText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0d0e16' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <View style={{ paddingHorizontal: 16, paddingTop: 48, paddingBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <PixelText size="sm" style={{ color: '#ffd700' }}>TAREFAS</PixelText>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{ backgroundColor: '#232742', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 12, paddingVertical: 8 }}
        >
          <PixelText size="xs" style={{ color: '#ffd700' }}>+ NOVO</PixelText>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} contentContainerStyle={{ paddingBottom: 24 }}>
        {todos.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 48 }}>
            <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', lineHeight: 20 }}>
              NENHUMA TAREFA PENDENTE.{'\n'}ADICIONE UMA!
            </PixelText>
          </View>
        ) : (
          todos.map(todo => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onComplete={() => handleComplete(todo)}
              onDelete={() => handleDelete(todo.id)}
            />
          ))
        )}
      </ScrollView>

      <CreateTodoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={create}
      />
    </View>
  );
}
