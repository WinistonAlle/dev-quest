import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';

// Diz se a tela está em foco.
//
// Motivo de existir: no web o navegador de abas NÃO desmonta nem esconde a tela
// que saiu de foco — ele a mantém montada, com `display: flex`, só empurrada
// para `z-index: -1`. Como todas as telas do app são transparentes (para o
// fundo animado aparecer), cada aba já visitada continua vazando por trás da
// atual, e acumula: depois de passar por 4 abas havia 5 telas sobrepostas ao
// mesmo tempo. Era isso que fazia "uma página abrir por cima da outra" e o
// perfil "não fechar" mesmo depois do voltar.
//
// `detachInactiveScreens` e `freezeOnBlur` não resolvem no web (testado: o DOM
// segue igual), então a tela se recusa a renderar quando não está em foco.
//
// Trade-off aceito: sair da aba descarta o estado local dela (posição de
// rolagem, filtro escolhido). Em troca, nada de vazamento — e é o que o usuário
// espera ao "fechar" uma tela.
export function useScreenFocused(): boolean {
  const [focused, setFocused] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, [])
  );

  return focused;
}
