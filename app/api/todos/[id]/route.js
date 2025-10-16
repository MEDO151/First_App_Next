import  connectDB  from "@/lib/connectDB.js";
import Todo from "@/lib/models/todos.js";
import { NextResponse } from "next/server";

export async function GET(request,{params}) {
    try {
        await connectDB();
        const { id } =  params;
        const todo = await Todo.findById(id);
        return NextResponse.json({ todo }, { status: 200 });
    } catch (error) {
        console.log(`something went wrong: ${error}`);
        return NextResponse.json({ error: error.message  }, { status: 500 });
    }
}

export async function DELETE(request,{params}) {
    try {
        await connectDB();
        const { id } =  params;
        await Todo.findByIdAndDelete(id);
        return NextResponse.json({ message: "Todo deleted" }, { status: 200 });
    } catch (error) {
        console.log(`something went wrong: ${error}`);
        return NextResponse.json({ error }, { status: 500 });
    }
}

export async function PATCH(request,{params}) {
    try {
        await connectDB();
        const { id } =  params;
        const todo = await request.json();
        const todoId = id;
        await Todo.findByIdAndUpdate(todoId, todo);
        return NextResponse.json({ message: "Todo updated" }, { status: 200 });
    } catch (error) {
        console.log(`something went wrong: ${error}`);
        return NextResponse.json({ error }, { status: 500 });
    }
}