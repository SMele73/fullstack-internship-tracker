package com.mele.tracker;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByRoleId(Long roleId);
}
