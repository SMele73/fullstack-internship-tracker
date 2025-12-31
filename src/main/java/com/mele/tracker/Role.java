package com.mele.tracker;

import jakarta.persistence.*;

@Entity
@Table(name = "roles")
public class Role {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Company company;

    @Column(nullable = false)
    private String title;

    private String location;
    private Boolean remote;

    public Role() {}

    public Role(Company company, String title, String location, Boolean remote) {
        this.company = company;
        this.title = title;
        this.location = location;
        this.remote = remote;
    }

    public Long getId() {return id;}
    public Company getCompany() {return company;}
    public String getTitle() {return title;}
    public String getLocation() {return location;}
    public Boolean getRemote() {return remote;}

    public void setCompany(Company company) {this.company = company;}
    public void setTitle(String title) {this.title = title;}
    public void setLocation(String location) {this.location = location;}
    public void setRemote(Boolean remote) {this.remote = remote;}

}
