package com.mele.tracker;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "applications")
public class Application {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Role role;

    @Column(nullable = false)
    private LocalDate dateApplied;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApplicationStatus currentStatus;

    public Application() {}

    public Application(Role role, LocalDate dateApplied, ApplicationStatus currentStatus) {
        this.role = role;
        this.dateApplied = dateApplied;
        this.currentStatus = currentStatus;
    }

    public Long getId() {return id;}
    public Role getRole() {return role;}
    public LocalDate getDateApplied() {return dateApplied;}
    public ApplicationStatus getCurrentStatus() {return currentStatus;}

    public void setCurrentStatus(ApplicationStatus currentStatus) {this.currentStatus = currentStatus;}
}
