import React, { useState } from "react";
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Calendar, Circle, CheckCircle2, SquarePen, Trash2 } from "lucide-react";
import { Input } from "./ui/input";
import api from "@/lib/axios";
import { toast } from "sonner";

const TaskCard = ({ task, index, handleTaskChanged }) => {

    const [isEditting, setIsEditting] = useState(false);
    const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "")

    // xoa nhiem vu
    const deleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);
            toast.success("Da xoa thanh cong");
            handleTaskChanged();
        } catch (error) {
            console.error("Co loi: ", error);
            toast.error("Xoa that bai");
        }
    }

    // update nhiem vu
    const updateTask = async () => {
        try {
            setIsEditting(false);
            await api.put(`/tasks/${task._id}`, {
                title: updateTaskTitle
            });
            toast.success("Cap nhat thanh cong");
            handleTaskChanged();
        } catch (error) {
            console.error("Co loi: ", error);
            toast.error("Cap nhat that bai");
        }
    }

    // tick de hoan thanh nhiem vu
    const toggleTaskCompleteButton = async () => {
        try {
            if (task.status === 'active') {
                await api.put(`/tasks/${task._id}`, {
                    status: "complete",
                    completedAt: new Date().toISOString()
                })
                toast.success('Da hoan thanh! ');
            } else {
                await api.put(`/tasks/${task._id}`, {
                    status: "active",
                    completedAt: null
                })
            }
            handleTaskChanged(); // reload lai trang
        } catch (error) {
            console.error("Co loi: ", error);
            toast.error("that bai");
        }
    }

    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            updateTask();
        }
    }

    return (
        <Card
            className={cn("p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
                task.status === "complete" && "opacity-75"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center gap-4">
                {/* icon tron checkbox */}
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                        "flex-shrink-0 size-8 rounded-full transition-all duration-200",
                        task.status === "complete"
                            ? "text-success hover:text-success/80"
                            : "text-muted-foreground hover:text-primary"
                    )}
                    onClick={toggleTaskCompleteButton}
                >
                    {task.status === "complete" ? (
                        <CheckCircle2 className="size-5" />
                    ) : (
                        <Circle className="size-5" />
                    )}

                </Button>

                {/* Hien thi nhiem vu */}
                <div className="flex-1 min-w-0">
                    {isEditting ? (
                        <Input
                            placeholder="Viet gi do di cu"
                            className="flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20"
                            type="text"
                            value={updateTaskTitle}
                            onChange={(e) => setUpdateTaskTitle(e.target.value)}
                            onKeyPress={handleKeyPress}
                            onBlur={() => {
                                setIsEditting(false);
                                setUpdateTaskTitle(task.title || "");
                            }}
                        />
                    ) : (
                        <p
                            className={cn(
                                "text-base transition-all duration-200",
                                task.status === "complete"
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground"
                            )}
                        >
                            {task.title}
                        </p>
                    )

                    }
                    {/* ngay tao va ngay hoan thanh */}
                    <div className="flex items-center gap-2 mt-1">
                        <Calendar className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                            {new Date(task.createdAt).toLocaleString()}
                        </span>
                        {task.completedAt && (
                            <>
                                <span className="text-xs text-muted-foreground"> - </span>
                                <Calendar className="size-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                    {new Date(task.completedAt).toLocaleString()}
                                </span>
                            </>
                        )}
                    </div>
                </div>

                {/* nut chinh va xoa */}
                <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
                    {/* nut edit */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 transition-color size-8 text-muted-foreground hover:text-info"
                        onClick={() => {
                            setIsEditting(true);
                            setUpdateTaskTitle(task.title || "");
                        }}


                    >
                        <SquarePen className="size-4" />
                    </Button>

                    {/* nut xoa */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 transition-color size-8 text-muted-foreground hover:text-destructive"
                        onClick={() => deleteTask(task._id)}
                    >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            </div>
        </Card>
    )
};

export default TaskCard