import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import AddTask from "@/components/AddTask";
import StatsAndFilter from "@/components/StatsAndFilter";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import api from "@/lib/axios";

const HomePage = () => {
    const [taskBuffer, setTaskBuffer] = useState([]);
    const [filter, setFilter] = useState("all");
    const [activeTaskCount, setActiveTaskCount] = useState(0);
    const [completeTaskCount, setCompleteTaskCount] = useState(0);

    useEffect(() => {
        fetchTasks();
    }, []);


    //logic
    const fetchTasks = async () => {
        try {
            const res = await api.get("/tasks");
            setTaskBuffer(res.data.tasks);
            setActiveTaskCount(res.data.activeCount); //set gia tri lay duoc tu tasksController 
            setCompleteTaskCount(res.data.completeCount);
        } catch (error) {
            console.error("Loi khi lay tasks: ", error);
            toast.error("Loi khi lay nhiem vu!");

        }
    };

    // loc nhiem vu
    const filteredTask = taskBuffer.filter((task) => {
        switch (filter) {
            case "active":
                return task.status === "active";
            case "completed":
                return task.status === "complete";
            default:
                return true;
        }
    });

    const handleTaskChanged = () => { //Reload lai trang Home
        fetchTasks();
    }

    return (
        <div className="min-h-screen w-full bg-white relative">
            {/* Dual Gradient Overlay Swapped Background */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `
            linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
            radial-gradient(circle 500px at 20% 20%, rgba(139,92,246,0.3), transparent),
            radial-gradient(circle 500px at 80% 80%, rgba(59,130,246,0.3), transparent)
            `,
                    backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
                }}
            />
            {/* Your Content/Components */}



            <div className="container pt-8 mx-auto relative z-10">
                <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
                    <Header />

                    <AddTask handleNewTaskAdded={handleTaskChanged} />

                    <StatsAndFilter
                        filter={filter}
                        setFilter={setFilter}
                        activeTasksCount={activeTaskCount}
                        completedTasksCount={completeTaskCount}
                    />

                    <TaskList filteredTasks={filteredTask} filter={filter} handleTaskChanged={handleTaskChanged} />

                    <div className="flex flex-col item-center justify-between gap-6 sm:flex-row">
                        <TaskListPagination />
                        <DateTimeFilter />
                    </div>
                </div>
            </div>
        </div>

    )
}
export default HomePage