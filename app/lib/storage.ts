export const getClients = () => {

  if (typeof window === "undefined") {
    return [];
  }

  const data = localStorage.getItem("clients");

  return data
    ? JSON.parse(data)

    : [];
};

export const saveClients = (clients: any) => {

  localStorage.setItem(
    "clients",
    JSON.stringify(clients)
  );
};

export const markAsPaid = (id: number) => {

  const clients = getClients();

  const updated = clients.map(
    (client: any) => {

      if (client.id === id) {

        return {
          ...client,
          status: "Paid",
        };
      }

      return client;
    }
  );

  saveClients(updated);
};