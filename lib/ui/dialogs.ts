import { Alert, Platform } from 'react-native';

// Alert.alert is no-op on React Native Web; on browser we use window.alert/confirm.

export function showAlert(title: string, message?: string): void {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
    return;
  }
  Alert.alert(title, message);
}

interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

export function showConfirm({ title, message, confirmLabel, destructive, onConfirm }: ConfirmOptions): void {
  if (Platform.OS === 'web') {
    if (window.confirm(message ? `${title}\n\n${message}` : title)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmLabel ?? 'OK', style: destructive ? 'destructive' : 'default', onPress: onConfirm },
  ]);
}
