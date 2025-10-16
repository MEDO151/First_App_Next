import  connectDB  from "@/lib/connectDB.js";
import Todo from "@/lib/models/todos.js";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDB();
        const todos = await Todo.find();
        return NextResponse.json({ todos }, { status: 200 });
    } catch (error) {
        console.log(`something went wrong: ${error}`);
        return NextResponse.json({ error: error.message  }, { status: 500 });
    }
}



//post
export async function POST(request) {
    try {
        await connectDB();
        const todo = await request.json();
        await Todo.create(todo);
        return NextResponse.json({ todo }, { status: 201 });
    } catch (error) {
        console.log(`something went wrong: ${error}`);
        return NextResponse.json({ error }, { status: 500 });
    }
}

