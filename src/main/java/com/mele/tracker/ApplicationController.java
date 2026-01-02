package com.mele.tracker;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationRepository applicationRepo;
    private final RoleRepository roleRepo;

    public ApplicationController(ApplicationRepository applicationRepo, RoleRepository roleRepo) {
        this.applicationRepo = applicationRepo;
        this.roleRepo = roleRepo;
    }

    @GetMapping
    public List<Application> list(@RequestParam(required = false) Long roleId) {
        return roleId == null ? applicationRepo.findAll() : applicationRepo.findByRoleId(roleId);
    }

    public static class CreateApplicationRequest {
        @NotNull public Long roleId;
        @NotNull public LocalDate dateApplied;
        @NotNull public ApplicationStatus status;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Application create(@RequestBody @Valid CreateApplicationRequest request) {
        Role role = roleRepo.findById(request.roleId).orElseThrow(() -> new IllegalArgumentException("Role not found: " + request.roleId));
        return applicationRepo.save(new Application(role, request.dateApplied, request.status));
    }
}
