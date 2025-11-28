package com.taskmanagement.repository;

import com.taskmanagement.entity.Task;
import com.taskmanagement.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUser(User user);
    List<Task> findByUserAndCompleted(User user, Boolean completed);
    List<Task> findByUserAndDeadlineBeforeAndCompletedFalse(User user, LocalDateTime deadline);
    List<Task> findByUserAndPriorityAndCompletedFalse(User user, Task.Priority priority);
}

