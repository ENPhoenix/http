/**
 *  Класс для создания формы создания нового тикета
 * */
export default class TicketForm {
  constructor() {
    this.modal = null;
  }

  createModal(title, content, onSubmit, onCancel) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal';

    const header = document.createElement('div');
    header.className = 'modal-header';
    header.textContent = title;

    const body = document.createElement('div');
    body.className = 'modal-body';
    body.appendChild(content);

    const footer = document.createElement('div');
    footer.className = 'modal-footer';

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn';
    cancelBtn.textContent = 'Отмена';
    cancelBtn.addEventListener('click', () => {
      this.closeModal();
      if (onCancel) onCancel();
    });

    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn';
    submitBtn.textContent = 'Ok';
    submitBtn.addEventListener('click', () => {
      if (onSubmit) onSubmit();
    });

    footer.appendChild(cancelBtn);
    footer.appendChild(submitBtn);

    modal.appendChild(header);
    modal.appendChild(body);
    modal.appendChild(footer);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    this.modal = overlay;

    return overlay;
  }

  closeModal() {
    if (this.modal) {
      this.modal.remove();
      this.modal = null;
    }
  }

  createTicketForm(ticket = null) {
    const form = document.createElement('form');

    const nameGroup = document.createElement('div');
    nameGroup.className = 'form-group';

    const nameLabel = document.createElement('label');
    nameLabel.textContent = 'Краткое описание';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.name = 'name';
    nameInput.value = ticket ? ticket.name : '';

    nameGroup.appendChild(nameLabel);
    nameGroup.appendChild(nameInput);

    const descGroup = document.createElement('div');
    descGroup.className = 'form-group';

    const descLabel = document.createElement('label');
    descLabel.textContent = 'Подробное описание';

    const descInput = document.createElement('textarea');
    descInput.name = 'description';
    descInput.value = ticket ? ticket.description : '';

    descGroup.appendChild(descLabel);
    descGroup.appendChild(descInput);

    form.appendChild(nameGroup);
    form.appendChild(descGroup);

    return { form, nameInput, descInput };
  }

  showCreateForm(callback) {
    const { form, nameInput, descInput } = this.createTicketForm();

    this.createModal(
      'Добавить тикет',
      form,
      () => {
        const data = {
          name: nameInput.value.trim(),
          description: descInput.value.trim(),
          status: false,
        };
        this.closeModal();
        callback(data);
      },
      () => {}
    );
  }

  showEditForm(ticket, callback) {
    const { form, nameInput, descInput } = this.createTicketForm(ticket);

    this.createModal(
      'Изменить тикет',
      form,
      () => {
        const data = {
          name: nameInput.value.trim(),
          description: descInput.value.trim(),
        };
        this.closeModal();
        callback(data);
      },
      () => {}
    );
  }

  showDeleteConfirmation(callback) {
    const text = document.createElement('div');
    text.className = 'delete-text';
    text.textContent = 'Вы уверены, что хотите удалить тикет? Это действие необратимо.';

    this.createModal(
      'Удалить тикет',
      text,
      () => {
        this.closeModal();
        callback();
      },
      () => {}
    );
  }
}
