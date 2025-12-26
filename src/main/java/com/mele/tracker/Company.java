package com.mele.tracker;

import jakarta.persistence.*;

@Entity
@Table(name = "companies", uniqueConstraints = @UniqueConstraint(columnNames = "name"))


public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    public Company() {}
    public Company(String name) {this.name = name;}

    public Long getId() {return id;}
    public String getName() {return name;}
    public void setName(String name) {this.name = name;}

}
