package com.mele.tracker;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;


@RestController
@RequestMapping("/api/companies")

public class CompanyController {
    private final CompanyRepository companyRepo;

    public CompanyController(CompanyRepository companyRepo) {this.companyRepo = companyRepo;}

    @GetMapping
    public List<Company> list() {return companyRepo.findAll();}

    public static class CreateCompanyRequest {@NotBlank public String name;}

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Company create(@RequestBody @Valid CreateCompanyRequest request) {
        String name = request.name.trim();
        if (companyRepo.existsByName(name)){
            throw new IllegalArgumentException("Company already exists" + name);
        }
        return companyRepo.save(new Company(name));}
}
