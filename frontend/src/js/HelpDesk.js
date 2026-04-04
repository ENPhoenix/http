import TicketView from './TicketView';
import TicketForm from './TicketForm';

/**
 *  Основной класс приложения
 * */
export default class HelpDesk {
  constructor(container, ticketService) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('This is not HTML element!');
    }
    this.container = container;
    this.ticketService = ticketService;
    this.ticketView = new TicketView();
    this.ticketForm = new TicketForm();
    this.tickets = [];
  }

  init() {
    this.createUI();
    this.loadTickets();
    this.bindEvents();
  }

  createUI() {
    this.container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'container';

    const header = document.createElement('div');
    header.className = 'header';

    const title = document.createElement('h1');
    title.textContent = 'HelpDesk';

    const addBtn = document.createElement('button');
    addBtn.className = 'btn add-btn';
    addBtn.textContent = 'Добавить тикет';
    addBtn.dataset.action = 'add';

    header.appendChild(title);
    header.appendChild(addBtn);

    this.ticketsList = document.createElement('div');
    this.ticketsList.className = 'tickets-list';

    wrapper.appendChild(header);
    wrapper.appendChild(this.ticketsList);
    this.container.appendChild(wrapper);
  }

  loadTickets() {
    this.ticketService.list((error, tickets) => {
      if (error) {
        return;
      }

      this.tickets = tickets || [];
      this.ticketView.renderTickets(this.ticketsList, this.tickets);
    });
  }

  bindEvents() {
    this.container.addEventListener('click', (e) => {
      const action = e.target.dataset.action;
      const ticketEl = e.target.closest('.ticket-item');

      if (action === 'add') {
        this.handleAdd();
        return;
      }

      if (!ticketEl) return;

      const id = ticketEl.dataset.id;

      switch (action) {
        case 'toggle':
          e.stopPropagation();
          this.handleToggle(id, ticketEl);
          break;
        case 'edit':
          e.stopPropagation();
          this.handleEdit(id);
          break;
        case 'delete':
          e.stopPropagation();
          this.handleDelete(id);
          break;
        default:
          this.handleShowDescription(id, ticketEl);
      }
    });
  }

  handleAdd() {
    this.ticketForm.showCreateForm((data) => {
      this.ticketService.create(data, (error, ticket) => {
        if (error) {
          return;
        }
        this.loadTickets();
      });
    });
  }


  handleEdit(id) {
    this.ticketService.get(id, (error, ticket) => {
      if (error) {
        return;
      }

      this.ticketForm.showEditForm(ticket, (data) => {
        this.ticketService.update(id, data, (error) => {
          if (error) {
            return;
          }
          this.loadTickets();
        });
      });
    });
  }


  handleDelete(id) {
    this.ticketForm.showDeleteConfirmation(() => {
      this.ticketService.delete(id, (error) => {
        if (error) {
          return;
        }
        this.loadTickets();
      });
    });
  }


  handleToggle(id, ticketEl) {
    const ticket = this.tickets.find((t) => t.id === id);
    if (!ticket) return;

    const newStatus = !ticket.status;
    this.ticketService.update(id, { status: newStatus }, (error) => {
      if (error) {
        return;
      }
      this.loadTickets();
    });
  }


  handleShowDescription(id, ticketEl) {
    const existingDesc = ticketEl.querySelector('.ticket-description');
    
    if (existingDesc) {
      existingDesc.remove();
      return;
    }

    this.ticketService.get(id, (error, ticket) => {
      if (error) {
        return;
      }
      this.ticketView.showTicketDescription(ticketEl, ticket.description);
    });
  }

}
