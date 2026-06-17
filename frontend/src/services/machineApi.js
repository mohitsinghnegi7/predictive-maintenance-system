import API from './api.js';

export const getMachines = () =>
  API.get(`/machine/user`);

export const addMachine = (data) => API.post("/machine", data);

export const getMachineById = (id) =>
  API.get(`/machine/${id}`);