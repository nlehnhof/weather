import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

class Task {
    private final String title;
    private boolean done;

    Task(String title) {
        this.title = title;
        this.done = false;
    }

    public String toString() {
        return (done ? "[Y] " : "[ ] ") + title;
    }

    public void markAsComplete() {
        this.done = true;
    }

    public boolean isDone() {
        return done;
    }
}

public class TaskTracker {
    private static final List<Task> tasks = new ArrayList<>();
    private static final Scanner in = new Scanner(System.in);

    public static void main(String[] args) {
        while (true) {
            System.out.println("\n1. Add Task 2. list tasks 3) mark as Complete 4) Exit");
            System.out.print("Choose: ");
            String choice = in.nextLine().trim();
            switch (choice) {
                case "1": addTask(); break;
                case "2": listTasks(); break;
                case "3": markAsComplete(); break;
                case "4": System.out.println("Bye!"); return;
                default: System.out.println("Invalid Option.");
            }
        }
    }

    private static void addTask() {
        System.out.print("Task Title: ");
        String title = in.nextLine().trim();
        if (title.isEmpty()) {
            System.out.println("Title cannot be empty.");
            return;
        }
        tasks.add(new Task(title));
        System.out.println("Added");
    }

    private static void listTasks() {
        if (tasks.isEmpty()) {
            System.out.println("No tasks in list");
            return;
        }
        for (int i = 0; i < tasks.size(); i++) {
            System.out.println((i+1) + ". " + tasks.get(i) + "\n");
        }
    }

    private static void markAsComplete() {
        listTasks();
        if (tasks.isEmpty()) return; 
        System.out.print("Enter task number to Mark Complete: ");
        try {
            int index = Integer.parseInt(in.nextLine().trim()) - 1;
            if (index >= 0 && index < tasks.size()) {
                tasks.get(index).markAsComplete();
                System.out.println("Marked as Complete.");
            } else {
                System.out.println("Invalid Task number.");
            }
        } catch (NumberFormatException e) {
            System.out.println("Please enter a number");
        }
    }
}
