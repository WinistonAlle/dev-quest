import { useEffect, useRef, useState } from 'react';
import { Text, type TextStyle } from 'react-native';
import { theme } from '@/lib/ui/theme';

interface TypeLineProps {
  text: string;
  speed?: number;
  style?: TextStyle;
}

// Prompt de boot com efeito de digitação + cursor piscando, como a hero da landing.
export function TypeLine({ text, speed = 46, style }: TypeLineProps) {
  const [shown, setShown] = useState('');
  const [blink, setBlink] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let i = 0;
    timer.current = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length && timer.current) clearInterval(timer.current);
    }, speed);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [text, speed]);

  useEffect(() => {
    const b = setInterval(() => setBlink((p) => !p), 540);
    return () => clearInterval(b);
  }, []);

  return (
    <Text style={[{ fontFamily: theme.mono, color: theme.green, fontSize: 14 }, style]}>
      {shown}
      <Text style={{ opacity: blink ? 1 : 0 }}>▌</Text>
    </Text>
  );
}
