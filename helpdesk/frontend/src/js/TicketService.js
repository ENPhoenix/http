import createRequest from './api/createRequest';

/**
 *  Класс для связи с сервером.
 *  Содержит методы для отправки запросов на сервер и получения ответов
 * */
export default class TicketService {
  constructor(baseUrl = 'http://localhost:7070') {
    this.baseUrl = baseUrl;
  }

  async list(callback) {
    try {
      const url = `${this.baseUrl}?method=allTickets`;
      const data = await createRequest({ method: 'GET', url });
      callback(null, data);
    } catch (error) {
      callback(error, null);
    }
  }

  async get(id, callback) {
    try {
      const url = `${this.baseUrl}?method=ticketById&id=${id}`;
      const data = await createRequest({ method: 'GET', url });
      callback(null, data);
    } catch (error) {
      callback(error, null);
    }
  }

  async create(data, callback) {
    try {
      const url = `${this.baseUrl}?method=createTicket`;
      const result = await createRequest({ method: 'POST', url, data });
      callback(null, result);
    } catch (error) {
      callback(error, null);
    }
  }

  async update(id, data, callback) {
    try {
      const url = `${this.baseUrl}?method=updateById&id=${id}`;
      const result = await createRequest({ method: 'POST', url, data });
      callback(null, result);
    } catch (error) {
      callback(error, null);
    }
  }

  async delete(id, callback) {
    try {
      const url = `${this.baseUrl}?method=deleteById&id=${id}`;
      await createRequest({ method: 'GET', url });
      callback(null, null);
    } catch (error) {
      callback(error, null);
    }
  }
}
