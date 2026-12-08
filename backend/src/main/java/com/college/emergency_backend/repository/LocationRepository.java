package com.college.emergency_backend.repository;

import com.college.emergency_backend.model.Location;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface LocationRepository extends MongoRepository<Location, String> {

}