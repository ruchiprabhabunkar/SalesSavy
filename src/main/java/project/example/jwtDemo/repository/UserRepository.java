package project.example.jwtDemo.repository;



import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import project.example.jwtDemo.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername (String username);

    boolean existsByUsername(String username);
}