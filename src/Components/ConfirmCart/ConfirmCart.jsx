const ConfirmCart = ({
  isOpen,
  title = "Confirmation",
  message,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content rounded-4 shadow">

          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onCancel}
            />
          </div>

          <div className="modal-body">
            <p className="text-muted mb-0">{message}</p>
          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Annuler
            </button>

            <button
              className="btn btn-success text-white"
              onClick={onConfirm}
            >
              Confirmer
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConfirmCart;

