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

    async function handleDelete(id) {
        await fetch(`http://localhost:3000/api/todos/${id}`, {
            method: "DELETE",
        });
        getTodos();
    }

    async function handleEdit(id) {
        const updatedTitle = prompt("Enter new title:");
        const updatedAuthor = prompt("Enter new author:");
        if (!updatedTitle || !updatedAuthor) return;

        await fetch(`http://localhost:3000/api/todos/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title: updatedTitle, author: updatedAuthor }),
        });
        getTodos();
    }

    useEffect(() => {
        getTodos();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 mt-5 to-slate-300 p-10">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-center text-amber-800 mb-8">Todo App</h1>
                <div className="bg-white p-8 rounded-lg shadow-md mb-12">
                    <h2 className="text-2xl font-semibold text-amber-800 mb-6 text-center">Add New Todo</h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input
                            onChange={(e) => setTodo({ ...todos, title: e.target.value })}
                            type="text"
                            name="title"
                            placeholder="Enter title"
                            value={todos.title}
                            className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                        <input
                            onChange={(e) => setTodo({ ...todos, author: e.target.value })}
                            type="text"
                            name="author"
                            placeholder="Enter author"
                            value={todos.author}
                            className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                        <button
                            type="submit"
                            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-md transition"
                        >
                            Add Todo
                        </button>
                    </form>
                </div>
                <h2 className="text-2xl font-semibold text-center text-amber-800 mb-6">All Todos</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allTodos.map((todo) => (
                        <div
                            key={todo._id}
                            className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center gap-3"
                        >
                            <h3 className="text-xl font-bold text-gray-800">{todo.title}</h3>
                            <p className="text-gray-600">by {todo.author}</p>
                            <div className="flex gap-4 mt-4">
                                <button
                                    onClick={() => handleEdit(todo._id)}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-md"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(todo._id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
