package in.csb.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import in.csb.request.model.CardRequest;

public interface CardRequestRepository extends JpaRepository<CardRequest, Integer> {
}