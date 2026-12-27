import useBaseUrl from '@docusaurus/useBaseUrl';
import {useCallback, useEffect, useState} from 'react';
import type {PantoneColor} from '../pantone/acb';
import {loadPantoneColors} from '../pantone/cache';

interface PantoneState {
  colors: PantoneColor[];
  loading: boolean;
  error: string | null;
}

/** Lazily load the Pantone library only when a component needs it. */
export function usePantoneColors(enabled: boolean = true) {
  const url = useBaseUrl('/pantone/Pantone Solid Coated 2024 V5.acb');
  const [state, setState] = useState<PantoneState>({
    colors: [],
    loading: false,
    error: null,
  });

  const reload = useCallback(() => {
    setState((prev) => ({...prev, loading: true, error: null}));
    loadPantoneColors(url)
      .then((colors) => setState({colors, loading: false, error: null}))
      .catch((error: unknown) =>
        setState({
          colors: [],
          loading: false,
          error: error instanceof Error ? error.message : '加载失败',
        }),
      );
  }, [url]);

  useEffect(() => {
    if (enabled) reload();
  }, [enabled, reload]);

  return {...state, reload};
}
