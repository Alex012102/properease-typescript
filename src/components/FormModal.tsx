import { type ComponentType } from "react";
import { useModal } from "../store/ModalContext";
import { formRegistry } from "../lib/constants/forms";
import { formComponents, type FormProps } from "./forms";
import Modal from "./Modal";

export default function FormModal() {
  const { modal, close } = useModal();
  if (!modal) return null;

  const Form = formComponents[modal.key] as ComponentType<FormProps>;
  const config = formRegistry[modal.key];

  const handleSuccess = () => {
    modal.onSuccess?.();
    close();
  };

  return (
    <Modal
      title={config.title}
      description={config.description}
      onClose={close}
    >
      <Form payload={modal.payload} onSuccess={handleSuccess} />
    </Modal>
  );
}
