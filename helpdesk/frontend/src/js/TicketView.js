/**
 *  Класс для отображения тикетов на странице.
 *  Он содержит методы для генерации разметки тикета.
 * */
export default class TicketView {
  constructor() {}

  formatDate(timestamp) {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
  }

  createTicketElement(ticket) {
    const ticketEl = document.createElement('div');
    ticketEl.className = 'ticket-item';
    ticketEl.dataset.id = ticket.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'ticket-checkbox';
    checkbox.checked = ticket.status;
    checkbox.dataset.action = 'toggle';

    const content = document.createElement('div');
    content.className = 'ticket-content';

    const info = document.createElement('div');
    info.className = 'ticket-info';

    const name = document.createElement('div');
    name.className = 'ticket-name';
    name.textContent = ticket.name;

    info.appendChild(name);

    const meta = document.createElement('div');
    meta.className = 'ticket-meta';

    const date = document.createElement('div');
    date.className = 'ticket-date';
    date.textContent = this.formatDate(ticket.created);

    const actions = document.createElement('div');
    actions.className = 'ticket-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'action-btn';
    editBtn.innerHTML = '&#9998;';
    editBtn.dataset.action = 'edit';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'action-btn';
    deleteBtn.innerHTML = '&#10005;';
    deleteBtn.dataset.action = 'delete';

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    meta.appendChild(date);
    meta.appendChild(actions);

    content.appendChild(info);
    content.appendChild(meta);

    ticketEl.appendChild(checkbox);
    ticketEl.appendChild(content);

    return ticketEl;
  }

  renderTickets(container, tickets) {
    container.innerHTML = '';

    if (tickets.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Нет тикетов';
      container.appendChild(empty);
      return;
    }

    tickets.forEach((ticket) => {
      const ticketEl = this.createTicketElement(ticket);
      container.appendChild(ticketEl);
    });
  }

  showTicketDescription(ticketEl, description) {
    let descEl = ticketEl.querySelector('.ticket-description');
    
    if (descEl) {
      descEl.remove();
      return;
    }

    const info = ticketEl.querySelector('.ticket-info');
    descEl = document.createElement('div');
    descEl.className = 'ticket-description';
    descEl.textContent = description || 'Нет описания';
    info.appendChild(descEl);
  }
}
