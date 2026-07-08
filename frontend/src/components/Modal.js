import React from "react";
import { FiX } from "react-icons/fi";

export const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-fadeIn">
      <div className="card w-full max-w-md mx-4 p-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <FiX size={20} />
        </button>
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        {children}
      </div>
    </div>
  );
};

export const ConfirmDialog = ({ open, title = "Are you sure?", message, onConfirm, onCancel }) => (
  <Modal open={open} onClose={onCancel} title={title}>
    <p className="text-sm text-gray-500 mb-6">{message}</p>
    <div className="flex justify-end gap-3">
      <button onClick={onCancel} className="btn-secondary">
        Cancel
      </button>
      <button
        onClick={onConfirm}
        className="bg-red-500 hover:bg-red-600 text-white font-medium rounded-2xl px-5 py-3 transition-all"
      >
        Delete
      </button>
    </div>
  </Modal>
);

export default Modal;
