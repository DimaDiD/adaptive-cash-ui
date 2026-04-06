import { WorkflowSection as BaseWorkflowSection } from "../Workflow";

interface WorkflowSectionProps {
  counts: import("../../types").WorkflowCounts;
}

export function WorkflowSection({ counts }: WorkflowSectionProps) {
  return <BaseWorkflowSection counts={counts} />;
}