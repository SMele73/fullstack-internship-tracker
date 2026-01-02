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
    private ApplicationStatus status;

    public Application() {}

    public Application(Role role, LocalDate dateApplied, ApplicationStatus status) {
        this.role = role;
        this.dateApplied = dateApplied;
        this.status = status;
    }

    public Long getId() {return id;}
    public Role getRole() {return role;}
    public LocalDate getDateApplied() {return dateApplied;}
    public ApplicationStatus getStatus() {return status;}

    public void setRole(Role role) {this.role = role;}
    public void setDateApplied(LocalDate dateApplied) {this.dateApplied = dateApplied;}
    public void setStatus(ApplicationStatus status) {this.status = status;}
}
