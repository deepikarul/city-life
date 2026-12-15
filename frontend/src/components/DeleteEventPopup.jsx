import { useEffect, useId, useRef } from "react";
import PropTypes from "prop-types";
import "../css/DeleteEventPopup.css";

export default function DeleteEventPopup({ onConfirm, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, []);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      dialogRef.current.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="delete-event-popup"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <form method="dialog" className="delete-event-popup__form">
        <p id={titleId} className="delete-event-popup__title">
          Delete this event?
        </p>
        <div className="delete-event-popup__buttons">
          <button
            type="submit"
            className="delete-event-popup__button delete-event-popup__cancel"
            autoFocus
          >
            cancel
          </button>
          <button
            type="submit"
            className="delete-event-popup__button delete-event-popup__confirm"
            onClick={onConfirm}
          >
            delete
          </button>
        </div>
      </form>
    </dialog>
  );
}

DeleteEventPopup.propTypes = {
  onConfirm: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};
