import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnimationSpeed } from '../types/animation';

interface UseAnimationPlayerOptions {
  stepKey: string;
  durationSec: number;
  autoPlayOnStepChange?: boolean;
  continuousPreview?: boolean;
  onContinuousStepEnd?: () => void;
}

export function useAnimationPlayer({
  stepKey,
  durationSec,
  autoPlayOnStepChange = true,
  continuousPreview = false,
  onContinuousStepEnd,
}: UseAnimationPlayerOptions) {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlayOnStepChange);
  const [isCompleted, setIsCompleted] = useState(false);
  const [speed, setSpeed] = useState<AnimationSpeed>(1);

  const progressRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const onEndRef = useRef(onContinuousStepEnd);
  onEndRef.current = onContinuousStepEnd;

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  // 단계 변경 시 초기화 및 해당 단계 애니메이션 자동 1회 재생
  useEffect(() => {
    clearHoldTimer();
    progressRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setIsCompleted(false);
    setIsPlaying(autoPlayOnStepChange);
  }, [stepKey, autoPlayOnStepChange, clearHoldTimer]);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    let rafId = 0;
    const safeDurationMs = Math.max(400, durationSec * 1000);

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = now - lastTimeRef.current;
      lastTimeRef.current = now;

      const next = Math.min(
        1,
        progressRef.current + (dt * speed) / safeDurationMs
      );
      progressRef.current = next;
      setProgress(next);

      if (next >= 1) {
        setIsPlaying(false);
        setIsCompleted(true);
        if (continuousPreview && onEndRef.current) {
          // 전체 미리보기 연속 재생 모드에서만 다음 단계로 자동 진행
          holdTimerRef.current = window.setTimeout(() => {
            onEndRef.current?.();
          }, Math.round(700 / speed));
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, durationSec, speed, continuousPreview]);

  useEffect(() => {
    return () => {
      clearHoldTimer();
    };
  }, [clearHoldTimer]);

  const play = useCallback(() => {
    clearHoldTimer();
    if (progressRef.current >= 1) {
      progressRef.current = 0;
      setProgress(0);
      setIsCompleted(false);
    }
    lastTimeRef.current = null;
    setIsPlaying(true);
  }, [clearHoldTimer]);

  const pause = useCallback(() => {
    clearHoldTimer();
    setIsPlaying(false);
  }, [clearHoldTimer]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const replay = useCallback(() => {
    clearHoldTimer();
    progressRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setIsCompleted(false);
    setIsPlaying(true);
  }, [clearHoldTimer]);

  return {
    progress,
    isPlaying,
    isCompleted,
    speed,
    setSpeed,
    play,
    pause,
    togglePlay,
    replay,
  };
}
