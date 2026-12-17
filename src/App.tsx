import { useEffect, useState } from 'react';
import { EDUCATION_STAGES } from './data/educationFlow';
import { useEduModal } from './hooks/useEduModal';
import { usePracticeState } from './hooks/usePracticeState';
import { TopHeader } from './components/layout/TopHeader';
import { BottomControls } from './components/layout/BottomControls';
import { ClampingModal } from './components/modals/ClampingModal';
import { EduGuidanceModal } from './components/modals/EduGuidanceModal';
import { IncidentModal } from './components/modals/IncidentModal';
import { MainPage } from './pages/MainPage';
import { MachineSelectPage } from './pages/MachineSelectPage';
import { SafetyEducationPage } from './pages/SafetyEducationPage';
import { ToolEducationPage } from './pages/ToolEducationPage';
import { WorkpieceSetupPage } from './pages/WorkpieceSetupPage';
import { SequencePreviewPage } from './pages/SequencePreviewPage';
import { PracticeStepPage } from './pages/PracticeStepPage';
import { PreMachiningEduPage } from './pages/PreMachiningEduPage';
import { FinishingEduPage } from './pages/FinishingEduPage';
import { QualityInspectPage } from './pages/QualityInspectPage';
import { CompletionPage } from './pages/CompletionPage';

export function App() {
  const {
    state,
    canResume,
    currentStageIndex,
    currentStageDef,
    currentStageSteps,
    currentSubStepIndex,
    currentStep,
    totalStages,
    progressPercent,
    startNewPractice,
    resumePractice,
    goHome,
    selectMachine,
    goToStage,
    setSubStepIndex,
    goNextStage,
    goPrevStage,
    openSequencePreview,
    closeSequencePreview,
    markModalSeen,
    setSelectedMaterial,
    setWorkpieceDimensions,
    togglePreCheckItem,
  } = usePracticeState();

  const [incidentOpen, setIncidentOpen] = useState(false);
  const [clampingModalOpen, setClampingModalOpen] = useState(false);
  const [replaySeq, setReplaySeq] = useState(0);

  const activeMachine = state.selectedMachine ?? 'lathe';
  const clampingModalId = `modal-clamping-${activeMachine}`;
  const isClampingStep =
    currentStageDef.id === 'origin_setup' &&
    currentStep?.eduCategory === 'clamping';

  // 공작물 물림 단계에서는 ClampingModal을 우선 자동 표시하고, 그 외 단계는 일반 EduGuidanceModal 자동 표시
  const eduModal = useEduModal(
    currentStageDef,
    state.seenModalIds,
    markModalSeen,
    state.screenMode === 'stage' && !isClampingStep
  );

  useEffect(() => {
    if (
      state.screenMode === 'stage' &&
      isClampingStep &&
      !state.seenModalIds.includes(clampingModalId)
    ) {
      setClampingModalOpen(true);
    } else if (!isClampingStep) {
      setClampingModalOpen(false);
    }
  }, [state.screenMode, isClampingStep, clampingModalId, state.seenModalIds]);

  const handleCloseClampingModal = () => {
    markModalSeen(clampingModalId);
    setClampingModalOpen(false);
  };

  if (state.screenMode === 'main') {
    return (
      <MainPage
        savedState={state}
        canResume={canResume}
        progressPercent={progressPercent}
        onStartNew={startNewPractice}
        onResume={resumePractice}
      />
    );
  }

  if (state.screenMode === 'preview') {
    return (
      <>
        <SequencePreviewPage
          selectedMachine={state.selectedMachine}
          selectedMaterial={state.selectedMaterial}
          workpieceDimensions={state.workpieceDimensions}
          onBack={closeSequencePreview}
          onOpenIncident={() => setIncidentOpen(true)}
        />
        <IncidentModal
          isOpen={incidentOpen}
          onClose={() => setIncidentOpen(false)}
        />
      </>
    );
  }

  const isPracticeStep = currentStageDef.screenType === 'practice_step';
  const isCompletion = currentStageDef.screenType === 'completion';
  const needsMachineSelection =
    currentStageDef.id === 'machine_select' && !state.selectedMachine;
  const needsMaterialSelection =
    currentStageDef.id === 'workpiece_setup' && !state.selectedMaterial;

  const hasMoreSubSteps =
    isPracticeStep && currentSubStepIndex + 1 < currentStageSteps.length;

  const canGoNext =
    (currentStageIndex < totalStages - 1 || hasMoreSubSteps) &&
    !needsMachineSelection &&
    !needsMaterialSelection;

  const renderStageContent = () => {
    switch (currentStageDef.screenType) {
      case 'machine_select':
        return (
          <MachineSelectPage
            selectedMachine={state.selectedMachine}
            onSelectMachine={selectMachine}
            onOpenSequencePreview={openSequencePreview}
          />
        );
      case 'safety':
        return (
          <SafetyEducationPage
            selectedMachine={state.selectedMachine}
            stageDef={currentStageDef}
            onOpenGuidance={eduModal.openModalManually}
          />
        );
      case 'tool_edu':
        return (
          <ToolEducationPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            stageDef={currentStageDef}
            onOpenGuidance={eduModal.openModalManually}
          />
        );
      case 'workpiece_setup':
        return (
          <WorkpieceSetupPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            workpieceDimensions={state.workpieceDimensions}
            stageDef={currentStageDef}
            onSelectMaterial={setSelectedMaterial}
            onUpdateDimensions={setWorkpieceDimensions}
            onOpenGuidance={eduModal.openModalManually}
          />
        );
      case 'practice_step':
        return (
          <PracticeStepPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            workpieceDimensions={state.workpieceDimensions}
            stageDef={currentStageDef}
            stageSteps={currentStageSteps}
            subStepIndex={currentSubStepIndex}
            currentStep={currentStep}
            replaySeq={replaySeq}
            onSelectSubStep={(idx) => setSubStepIndex(currentStageDef.id, idx)}
            onOpenGuidance={eduModal.openModalManually}
            onOpenClampingModal={() => setClampingModalOpen(true)}
            onOpenStageEdu={(targetStage) => goToStage(targetStage)}
          />
        );
      case 'pre_machining':
        return (
          <PreMachiningEduPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            stageDef={currentStageDef}
            preCheckItems={state.preCheckItems}
            onTogglePreCheckItem={togglePreCheckItem}
            onOpenGuidance={eduModal.openModalManually}
          />
        );
      case 'finishing':
        return (
          <FinishingEduPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            stageDef={currentStageDef}
            onOpenGuidance={eduModal.openModalManually}
          />
        );
      case 'quality_inspect':
        return (
          <QualityInspectPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            stageDef={currentStageDef}
            onOpenGuidance={eduModal.openModalManually}
          />
        );
      case 'completion':
        return (
          <CompletionPage
            selectedMachine={state.selectedMachine}
            selectedMaterial={state.selectedMaterial}
            workpieceDimensions={state.workpieceDimensions}
            preCheckItems={state.preCheckItems}
            seenModalIds={state.seenModalIds}
            onStartNew={startNewPractice}
            onGoHome={goHome}
          />
        );
    }
  };

  const prevLabel =
    isPracticeStep && currentSubStepIndex > 0
      ? `이전 (${currentStageSteps[currentSubStepIndex - 1]?.stepNumber}번)`
      : currentStageIndex === 0
        ? '메인 화면'
        : '이전 단계';

  const nextLabel = needsMaterialSelection
    ? '소재를 먼저 선택하세요'
    : hasMoreSubSteps
      ? `다음 (${currentStageSteps[currentSubStepIndex + 1]?.stepNumber}번)`
      : currentStageIndex === totalStages - 2
        ? '실습 완료'
        : isCompletion
          ? '마지막 단계'
          : `다음 (${EDUCATION_STAGES[currentStageIndex + 1]?.shortTitle ?? '다음'})`;

  return (
    <div className="flex min-h-screen flex-col bg-metal-50 text-metal-900">
      <TopHeader
        selectedMachine={state.selectedMachine}
        currentStage={currentStageDef}
        currentStageIndex={currentStageIndex}
        totalStages={totalStages}
        progressPercent={progressPercent}
        hasGuidance={eduModal.hasGuidance || isClampingStep}
        onGoHome={goHome}
        onOpenGuidance={
          isClampingStep
            ? () => setClampingModalOpen(true)
            : eduModal.openModalManually
        }
        onOpenIncident={() => setIncidentOpen(true)}
        onOpenPreview={openSequencePreview}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-4 sm:px-5 sm:py-6">
        {renderStageContent()}
      </main>

      <BottomControls
        canGoPrev={currentStageIndex >= 0}
        canGoNext={canGoNext}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        showReplay={isPracticeStep}
        replayEnabled={isPracticeStep}
        onPrev={goPrevStage}
        onNext={goNextStage}
        onReplay={() => setReplaySeq((s) => s + 1)}
      />

      {currentStageDef.guidanceModal && (
        <EduGuidanceModal
          key={currentStageDef.guidanceModal.id}
          isOpen={eduModal.isOpen}
          title={currentStageDef.guidanceModal.title}
          summary={currentStageDef.guidanceModal.summary}
          details={currentStageDef.guidanceModal.details}
          caution={currentStageDef.guidanceModal.caution}
          onClose={eduModal.closeModal}
        />
      )}

      <ClampingModal
        isOpen={clampingModalOpen}
        machine={activeMachine}
        onClose={handleCloseClampingModal}
      />

      <IncidentModal
        isOpen={incidentOpen}
        onClose={() => setIncidentOpen(false)}
      />
    </div>
  );
}

export default App;
