
import { Plus, Circle, CheckCircle2, Target } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const tasks = [
    { title: "Work on productivity website", priority: "High", done: false },
    { title: "Practise English speaking", priority: "Medium", done: false },
    { title: "Complete project documentation", priority: "Low", done: true },
];

export default function DailyOverview() {
    return (
        <div className="daily-overview">
            <Card className="daily-tasks-card">
                <div className="panel-heading">
                    <div>
                        <h2>Daily Tasks</h2>
                        <p>Your tasks for today</p>
                    </div>

                    <button className="small-add-button" aria-label="Add task">
                        <Plus size={18} />
                    </button>
                </div>

                <div className="task-progress">
                    <div>
                        <span>Daily progress</span>
                        <strong>1 of 3 completed</strong>
                    </div>

                    <div className="progress-track">
                        <div className="progress-fill" />
                    </div>
                </div>

                <div className="task-list">
                    {tasks.map((task) => (
                        <div className="task-item" key={task.title}>
                            {task.done ? (
                                <CheckCircle2 size={19} className="task-completed-icon" />
                            ) : (
                                <Circle size={19} className="task-circle-icon" />
                            )}

                            <span className={task.done ? "task-done" : ""}>
                                {task.title}
                            </span>

                            <Badge
                                variant={
                                    task.priority === "High"
                                        ? "danger"
                                        : task.priority === "Medium"
                                            ? "warning"
                                            : "default"
                                }
                            >
                                {task.priority}
                            </Badge>
                        </div>
                    ))}
                </div>
            </Card>

            <Card className="daily-goals-card">
                <div className="panel-heading">
                    <div>
                        <h2>Daily Goals</h2>
                        <p>Stay focused on what matters</p>
                    </div>

                    <Target size={20} className="goal-icon" />
                </div>

                <div className="goal-empty">
                    <Target size={27} />
                    <p>No goals added yet</p>
                    <span>Start by creating your first daily goal.</span>
                    <button className="goal-add-button">
                        <Plus size={15} />
                        Add a goal
                    </button>
                </div>
            </Card>
        </div>
    );
}
