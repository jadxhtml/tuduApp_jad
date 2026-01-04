import React, { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import api from "@/lib/axios";
import { toast } from "sonner";

const AddTask = ({ handleNewTaskAdded }) => {
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const addTask = async () => {
        if (newTaskTitle.trim()) {
            try {
                await api.post("/tasks", { title: newTaskTitle });
                toast.success("Nhiem vu da duoc them vao");
                handleNewTaskAdded(); //reload taskList khi co nhiem vu moi
            } catch (error) {
                console.error("Co loi: ", error);
                toast.error("Them vao that bai");
            }
            setNewTaskTitle(""); //reset o input ve rong~
        } else {
            toast.error("Hay nhap noi dung cua nhiem vu");
        }
    }

    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    }

    return (
        <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
            <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                    type="text"
                    placeholder="Noi rang minh la.."
                    className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
                    value={newTaskTitle}
                    onChange={(even) => setNewTaskTitle(even.target.value)}
                    onKeyPress={handleKeyPress} //tu submit khi an enter
                />

                <Button variant="gradient" size="xl" className="px-6" onClick={addTask} >
                    <Plus className="size-5" />Thêm
                </Button>
            </div>
        </Card>
    )
}

export default AddTask