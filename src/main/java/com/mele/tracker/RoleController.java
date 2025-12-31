package com.mele.tracker;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RoleController {

    private final RoleRepository roleRepo;
    private final CompanyRepository companyRepo;

    public RoleController(RoleRepository roleRepo, CompanyRepository companyRepo) {
        this.roleRepo = roleRepo;
        this.companyRepo = companyRepo;
    }

    @GetMapping
    public List<Role> list(@RequestParam(required = false) Long companyId) {
        return (companyId == null) ? roleRepo.findAll() : roleRepo.findByCompanyId(companyId);
    }

    public static class CreateRoleRequest {
        @NotNull public Long companyId;
        @NotBlank public String title;
        public String location;
        public Boolean remote;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Role create(@RequestBody @Valid CreateRoleRequest request) {
        Company company = companyRepo.findById(request.companyId).orElseThrow(() -> new IllegalArgumentException("Company not found: " + request.companyId));
        return roleRepo.save(new Role(company, request.title.trim(), request.location, request.remote));
    }

}
