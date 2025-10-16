"use client";
import React, { useState, useEffect } from "react";

export default function Todos() {
    const [todos, setTodo] = useState({
        title: "",
        author: "",
    });

    const [allTodos, setTodos] = useState([]);
    const [editTodo, setEditTodo] = useState(null);

    async function getTodos() {
        const res = await fetch("http://localhost:3000/api/todos");
        const data = await res.json();
        setTodos(data.todos);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        await fetch("http://localhost:3000/api/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(todos),
        });
        setTodo({ title: "", author: "" });
        getTodos();
    }

    useEffect(() => {
        getTodos();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-300 flex flex-col items-center py-12">
            <h1 className="text-4xl font-bold text-amber-800 mb-8">Todo App</h1>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 mb-12 flex flex-col gap-4"
            >
                <h2 className="text-2xl font-semibold text-center text-amber-700 mb-2">Add New Todo</h2>
                <input
                    onChange={(e) => setTodo({ ...todos, title: e.target.value })}
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={todos.title}
                    className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    onChange={(e) => setTodo({ ...todos, author: e.target.value })}
                    type="text"
                    name="author"
                    placeholder="Author"
                    value={todos.author}
                    className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                    type="submit"
                    className="bg-amber-500 text-white font-semibold py-2 rounded-md hover:bg-amber-600 transition"
                >
                    Add
                </button>
            </form>

            <h2 className="text-2xl font-semibold text-amber-800 mb-6">All Todos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                {allTodos.map((todo) => (
                    <div
                        key={todo.id}
                        className="bg-white p-6 rounded-lg shadow-md text-center"
                    >
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{todo.title}</h3>
                        <p className="text-gray-600">By {todo.author}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
