import { NextResponse } from "next/server";

import fs from "fs";
import path from "path";

// GET PAYMENTS
export async function GET() {

  try {

    const filePath = path.join(
      process.cwd(),
      "data",
      "payments.json"
    );

    // FILE NOT EXIST
    if (
      !fs.existsSync(filePath)
    ) {

      fs.writeFileSync(
        filePath,
        "[]"
      );
    }

    const data =
      fs.readFileSync(
        filePath,
        "utf-8"
      );

    const payments =
      JSON.parse(data);

    return NextResponse.json(
      payments
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json([]);
  }
}

// SAVE PAYMENT
export async function POST(
  req: Request
) {

  try {

    const body =
      await req.json();

    const filePath =
      path.join(
        process.cwd(),
        "data",
        "payments.json"
      );

    // CREATE FILE
    if (
      !fs.existsSync(filePath)
    ) {

      fs.writeFileSync(
        filePath,
        "[]"
      );
    }

    const oldData =
      fs.readFileSync(
        filePath,
        "utf-8"
      );

    const payments =
      JSON.parse(oldData);

    const newPayment = {

      id: Date.now(),

      clientName:
        body.clientName,

      serviceType:
        body.serviceType,

      amount:
        body.amount,

      paymentDate:
        new Date()
          .toISOString()
          .split("T")[0],

      status: "Paid",
    };

    payments.push(
      newPayment
    );

    fs.writeFileSync(
      filePath,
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

    console.log(error);

    return NextResponse.json({

      success: false,

    });
  }
}