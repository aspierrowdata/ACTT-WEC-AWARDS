"use client";
import { Modal } from "./modal";
import { Button } from "./button";

export function ConfirmDialog({ open, onClose, onConfirm, title="Are you sure?", description, confirmLabel="Confirm", variant="primary" }: { open:boolean; onClose:()=>void; onConfirm:()=>void; title?:string; description?:string; confirmLabel?:string; variant?: "primary"|"error" }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      {description && <p className="text-sm text-muted mb-6">{description}</p>}
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant={variant==="error" ? "primary" : "gold"} onClick={onConfirm} className={variant==="error" ? "bg-red-600 hover:bg-red-700 text-white border-red-600" : undefined}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
