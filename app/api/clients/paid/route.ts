import { NextResponse } from "next/server";

import fs from "fs";
import path from "path";

export async function POST(req: Request) {

  try {

    const body =
      await req.json();

    const { id } =
      body;

    const filePath =
      path.join(
        process.cwd(),
        "data",
        "clients.json"
      );

    const jsonData =
      fs.readFileSync(
        filePath,
        "utf-8"
      );

    const clients =
      JSON.parse(jsonData);

    const updatedClients =
      await Promise.all(

        clients.map(
          async (
            client: any
          ) => {

            if (
              client.id === id
            ) {

              // NEXT MONTH
              const currentDate =
                new Date(
                  client.dueDate
                );

              currentDate.setMonth(
                currentDate.getMonth() + 1
              );

              const nextDueDate =
                currentDate
                  .toISOString()
                  .split("T")[0];

              // SAVE PAYMENT HISTORY

              await fetch(
                "http://localhost:3000/api/payments",
                {
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  body: JSON.stringify({

                    clientName:
                      client.clientName,

                    serviceType:
                      client.serviceType,

                    amount:
                      client.amount,
                  }),
                }
              );

              return {

                ...client,

                status: "Paid",

                lastPaidDate:
                  new Date()
                    .toISOString()
                    .split("T")[0],

                dueDate:
                  nextDueDate,
              };
            }

            return client;
          }
        )
      );

    fs.writeFileSync(
      filePath,
      JSON.stringify(
        updatedClients,
        null,
        2
      )
    );

    return NextResponse.json({

      success: true,

    });

  } catch (error) {

    console.log(error);

    return NextResponse.json({

      success: false,

    });
  }
}