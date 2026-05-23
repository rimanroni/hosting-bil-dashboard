import { NextResponse } from "next/server";

import fs from "fs";

import path from "path";

export async function GET() {

  try {

    const filePath = path.join(
      process.cwd(),
      "data",
      "clients.json"
    );

    const data =
      fs.readFileSync(
        filePath,
        "utf-8"
      );

    let clients =
      JSON.parse(data);

    // TODAY
    const today =
      new Date()
        .toISOString()
        .split("T")[0];

    // AUTO OVERDUE
    clients =
      clients.map(
        (client: any) => {

          if (

            client.status !==
              "Paid" &&

            client.dueDate < today

          ) {

            return {

              ...client,

              status:
                "Overdue",
            };
          }

          return client;
        }
      );

    // SAVE UPDATED DATA
    fs.writeFileSync(
      filePath,
      JSON.stringify(
        clients,
        null,
        2
      )
    );

    return NextResponse.json(
      clients
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      []
    );
  }
}