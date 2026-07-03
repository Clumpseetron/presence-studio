import { useEditorStore } from "@/stores/editorStore";
import { GeneralForm } from "./forms/GeneralForm";
import { DetailsForm } from "./forms/DetailsForm";
import { StateForm } from "./forms/StateForm";
import { ImagesForm } from "./forms/ImagesForm";
import { ButtonsForm } from "./forms/ButtonsForm";
import { TimestampsForm } from "./forms/TimestampsForm";
import { PartyForm } from "./forms/PartyForm";
import { SecretsForm } from "./forms/SecretsForm";
import { AdvancedForm } from "./forms/AdvancedForm";

const FORM_MAP = {
  general: GeneralForm,
  details: DetailsForm,
  state: StateForm,
  images: ImagesForm,
  buttons: ButtonsForm,
  timestamps: TimestampsForm,
  party: PartyForm,
  secrets: SecretsForm,
  advanced: AdvancedForm,
} as const;

export function EditorPanel() {
  const activeTab = useEditorStore((s) => s.activeTab);
  const Form = FORM_MAP[activeTab];

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-y-auto p-6">
        <Form />
      </div>
    </div>
  );
}
