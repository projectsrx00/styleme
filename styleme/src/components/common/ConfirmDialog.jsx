import React from "react";
import Modal from "./Modal";
import "./ConfirmDialog.css";

function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal isOpen={isOpen} title={title || "Confirmation"} onClose={onCancel}>
      <div className="confirm-dialog">
        <p className="confirm-dialog-message">{message}</p>
        <div className="confirm-dialog-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            {cancelText || "Annuler"}
          </button>
          <button type="button" className="btn btn-primary" onClick={onConfirm}>
            {confirmText || "Confirmer"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;