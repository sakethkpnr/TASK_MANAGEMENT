package com.taskmanagement.service;

import com.taskmanagement.dto.TaskDTO;
import com.taskmanagement.entity.Task;
import com.taskmanagement.entity.User;
import com.taskmanagement.repository.TaskRepository;
import com.taskmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public TaskDTO createTask(TaskDTO taskDTO, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = new Task();
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setDeadline(taskDTO.getDeadline());
        task.setPriority(taskDTO.getPriority() != null ? taskDTO.getPriority() : Task.Priority.MEDIUM);
        task.setCategory(taskDTO.getCategory());
        task.setCompleted(taskDTO.getCompleted() != null ? taskDTO.getCompleted() : false);
        task.setUser(user);
        
        Task savedTask = taskRepository.save(task);
        return convertToDTO(savedTask);
    }
    
    public TaskDTO updateTask(Long taskId, TaskDTO taskDTO, Long userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        // Verify task belongs to user
        if (!task.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized: Task does not belong to user");
        }
        
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setDeadline(taskDTO.getDeadline());
        task.setPriority(taskDTO.getPriority() != null ? taskDTO.getPriority() : Task.Priority.MEDIUM);
        task.setCategory(taskDTO.getCategory());
        
        Task updatedTask = taskRepository.save(task);
        return convertToDTO(updatedTask);
    }
    
    public void deleteTask(Long taskId, Long userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        // Verify task belongs to user
        if (!task.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized: Task does not belong to user");
        }
        
        taskRepository.delete(task);
    }
    
    public TaskDTO toggleComplete(Long taskId, Long userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        // Verify task belongs to user
        if (!task.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized: Task does not belong to user");
        }
        
        task.setCompleted(!task.getCompleted());
        Task updatedTask = taskRepository.save(task);
        return convertToDTO(updatedTask);
    }
    
    public List<TaskDTO> getAllTasksByUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Task> tasks = taskRepository.findByUser(user);
        return tasks.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<TaskDTO> getTasksByFilter(Long userId, String filter) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Task> tasks;
        
        switch (filter.toLowerCase()) {
            case "active":
                tasks = taskRepository.findByUserAndCompleted(user, false);
                break;
            case "completed":
                tasks = taskRepository.findByUserAndCompleted(user, true);
                break;
            case "overdue":
                tasks = taskRepository.findByUserAndDeadlineBeforeAndCompletedFalse(user, LocalDateTime.now());
                break;
            default:
                tasks = taskRepository.findByUser(user);
        }
        
        return tasks.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public void deleteCompletedTasks(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Task> completedTasks = taskRepository.findByUserAndCompleted(user, true);
        taskRepository.deleteAll(completedTasks);
    }
    
    private TaskDTO convertToDTO(Task task) {
        TaskDTO dto = new TaskDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setDeadline(task.getDeadline());
        dto.setPriority(task.getPriority());
        dto.setCategory(task.getCategory());
        dto.setCompleted(task.getCompleted());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUserId(task.getUser().getId());
        return dto;
    }
}

