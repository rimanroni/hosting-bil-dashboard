import { NextResponse } from "next/server";

import fs from "fs";
import path from "path";

export async function POST(req: Request) {

  try {

    const body =
      await req.json();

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

    const clientIndex =
      clients.findIndex(
        (item: any) =>
          item.id == body.id
      );

    if (
      clientIndex === -1
    ) {

      return NextResponse.json({
        success: false,
        message:
          "Client not found",
      });
    }

    clients[clientIndex] = {
      ...clients[clientIndex],
      ...body,
    };

    fs.writeFileSync(
      filePath,
      JSON.stringify(
        clients,
        null,
        2
      )
    );

    return NextResponse.json({
      success: true,
      message:
        "Client updated successfully",
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json({
      success: false,
      message:
        "Something went wrong",
    });
  }
}