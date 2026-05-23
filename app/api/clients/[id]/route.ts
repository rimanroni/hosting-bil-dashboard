import { NextResponse } from "next/server";

import fs from "fs";

import path from "path";

export async function DELETE(
  req: Request,
  { params }: any
) {

  try {

    const filePath = path.join(
      process.cwd(),
      "data",
      "clients.json"
    );

    const data = fs.readFileSync(
      filePath,
      "utf-8"
    );

    const clients = JSON.parse(data);

    const filteredClients =
      clients.filter(
        (client: any) =>
          client.id != params.id
      );

    fs.writeFileSync(
      filePath,
      JSON.stringify(
        filteredClients,
        null,
        2
      )
    );

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
    });
  }
}

export async function PATCH(
  req: Request,
  { params }: any
) {

  try {

    const clientsFilePath =
      path.join(
        process.cwd(),
        "data",
        "clients.json"
      );

    const paymentsFilePath =
      path.join(
        process.cwd(),
        "data",
        "payments.json"
      );

    // Clients Read
    const clientsData =
      fs.readFileSync(
        clientsFilePath,
        "utf-8"
      );

    const clients =
      JSON.parse(clientsData);

    let paymentData: any = null;

    // Update Client
    const updatedClients =
      clients.map(
        (client: any) => {

          if (
            client.id ==
            params.id
          ) {

            const currentDate =
              new Date(
                client.dueDate
              );

            currentDate.setDate(
              currentDate.getDate() + 30
            );

            const nextDate =
              currentDate
                .toISOString()
                .split("T")[0];

            paymentData = {

              id: Date.now(),

              clientName:
                client.clientName,

              amount:
                client.amount,

              serviceType:
                client.serviceType,

              paymentDate:
                new Date()
                  .toISOString()
                  .split("T")[0],
            };

            return {

              ...client,

              status: "Paid",

              dueDate: nextDate,
            };
          }

          return client;
        }
      );

    // Save Clients
    fs.writeFileSync(
      clientsFilePath,
      JSON.stringify(
        updatedClients,
        null,
        2
      )
    );

    // Read Payments
    const paymentOldData =
      fs.readFileSync(
        paymentsFilePath,
        "utf-8"
      );

    const payments =
      JSON.parse(
        paymentOldData
      );

    // Add Payment
    payments.push(paymentData);

    // Save Payments
    fs.writeFileSync(
      paymentsFilePath,
      JSON.stringify(
        payments,
        null,
        2
      )
    );

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    return NextResponse.json({
      success: false,
    });
  }
}