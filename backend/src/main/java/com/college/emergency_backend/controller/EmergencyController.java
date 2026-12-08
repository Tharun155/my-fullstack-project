package com.college.emergency_backend.controller;

import com.college.emergency_backend.model.Emergency;
import com.college.emergency_backend.repository.EmergencyRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emergencies")
@CrossOrigin(origins = "http://localhost:5173")
public class EmergencyController {

    private final EmergencyRepository emergencyRepository;

    public EmergencyController(EmergencyRepository emergencyRepository) {
        this.emergencyRepository = emergencyRepository;
    }

    @PostMapping
    public Emergency createEmergency(@RequestBody Emergency emergency) {

        if (emergency.getStatus() == null || emergency.getStatus().isEmpty()) {
            emergency.setStatus("ACTIVE");
        }

        return emergencyRepository.save(emergency);
    }

    @GetMapping
    public List<Emergency> getAllEmergencies() {
        return emergencyRepository.findAll();
    }

    @GetMapping("/active")
    public List<Emergency> getActiveEmergencies() {
        return emergencyRepository.findByStatus("ACTIVE");
    }

    @PutMapping("/{id}/resolve")
    public ResponseEntity<Emergency> resolveEmergency(@PathVariable String id) {

        return emergencyRepository.findById(id)
                .map(emergency -> {
                    emergency.setStatus("RESOLVED");
                    emergency.setEndTime(java.time.LocalDateTime.now().toString());

                    return ResponseEntity.ok(
                            emergencyRepository.save(emergency)
                    );
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEmergency(@PathVariable String id) {

        if (!emergencyRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        emergencyRepository.deleteById(id);

        return ResponseEntity.ok("Emergency deleted successfully");
    }
}