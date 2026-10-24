import client from "./client";

export const getLandingStats = () => {
  return client.get("/landing-stats").then((res) => res.data);
};
