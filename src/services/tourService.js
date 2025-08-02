import { fetchAPI } from "./api";

export const getTours = () => fetchAPI("/tours");
export const createTour = (data) =>
  fetchAPI("/tours", { method: "POST", body: JSON.stringify(data) });
export const deleteTour = (id) =>
  fetchAPI(`/tours/${id}`, { method: "DELETE" });
