import API from './api.js';

export const getHistory = (machineId) =>
  API.get(`/sensor-data/machine/${machineId}`);