import { NextResponse } from "next/server";

import fs from "fs";

import path from "path";

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const filePath = path.join(
      process.cwd(),
      "data",
      "clients.json"
    );

    const oldData = fs.readFileSync(
      filePath,
      "utf-8"
    );

    const clients = JSON.parse(oldData);

    clients.push(body);

    fs.writeFileSync(
      filePath,
      JSON.stringify(clients, null, 2)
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