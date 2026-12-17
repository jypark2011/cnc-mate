import { useCallback, useEffect, useState } from 'react';
import type { StageDefinition } from '../types/step';

export function useEduModal(
  stageDef: StageDefinition,
  seenModalIds: string[],
  onMarkSeen: (modalId: string) => void,
  enabled: boolean
) {
  const [isOpen, setIsOpen] = useState(false);

  const modalId = stageDef.guidanceModal?.id ?? null;

  useEffect(() => {
    if (!enabled || !modalId) {
      setIsOpen(false);
      return;
    }

    if (!seenModalIds.includes(modalId)) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [enabled, modalId, seenModalIds]);

  const closeModal = useCallback(() => {
    if (modalId) {
      onMarkSeen(modalId);
    }
    setIsOpen(false);
  }, [modalId, onMarkSeen]);

  const openModalManually = useCallback(() => {
    if (modalId) {
      setIsOpen(true);
    }
  }, [modalId]);

  return {
    isOpen,
    hasGuidance: Boolean(stageDef.guidanceModal),
    closeModal,
    openModalManually,
  };
}
