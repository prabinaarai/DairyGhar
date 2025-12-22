import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";

export async function POST(request) {
    try {
        await connectDB();
        const body = await request.json();

        const { customer, items, total, paymentMethod } = body;

        // Basic validation
        if (!customer || !items || !total) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        const newOrder = await Order.create({
            customer,
            items,
            total,
            paymentMethod,
        });

        return NextResponse.json(
            { message: "Order placed successfully", orderId: newOrder._id },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error placing order:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
