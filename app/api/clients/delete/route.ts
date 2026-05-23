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

    let clients =
      JSON.parse(jsonData);

    clients =
      clients.filter(
        (item: any) =>
          item.id != body.id
      );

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
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json({
      success: false,
    });
  }
}