import { ClientActivityTable } from "../ClientActivity";

interface ClientActivitySectionProps {
  clients: import("../../types").Client[];
}

export function ClientActivitySection({ clients }: ClientActivitySectionProps) {
  return <ClientActivityTable clients={clients} />;
}