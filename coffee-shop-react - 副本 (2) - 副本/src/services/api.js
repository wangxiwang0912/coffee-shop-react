import axios from 'axios';

const api = axios.create({
  baseURL: "/api"
});

export const getDrinksFromServer = () => {
  return api.get("/drinks");
};