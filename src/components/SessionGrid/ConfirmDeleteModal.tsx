import "../../styles/_createHallModal.scss";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  filmName: string;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  filmName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal__overlay">
      <div className="modal__content">
        <header className="modal__header">
          <h2>Подтверждение удаления</h2>
          <div className="modal__close" onClick={onClose}></div>
        </header>
        <div className="modal__form">
          <p className="m-0">Вы действительно хотите снять с сеанса фильм <span style={{fontWeight: "bold"}}>"{filmName}"</span>?</p>
          <div className="modal__actions">
            <button className="btn-box btn__primary" onClick={onConfirm}>
              Удалить
            </button>
            <button className="btn-box btn__secondary" onClick={onClose}>
              Отменить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
