
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";

export default function Home() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 700 }}>
        Component Library
      </h1>

      <p style={{ color: "var(--text-secondary)", marginBottom: 30 }}>
        Our reusable UI components.
      </p>

      <Card>
        <h2 style={{ marginBottom: 16 }}>Buttons</h2>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
        </div>
      </Card>

      <div style={{ height: 20 }} />

      <Card>
        <h2 style={{ marginBottom: 16 }}>Input</h2>
        <Input label="Task name" placeholder="Enter a task..." />
      </Card>

      <div style={{ height: 20 }} />

      <Card>
        <h2 style={{ marginBottom: 16 }}>Badges</h2>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Badge variant="primary">In progress</Badge>
          <Badge variant="success">Completed</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="danger">Overdue</Badge>
        </div>
      </Card>
    </main>
  );
}
