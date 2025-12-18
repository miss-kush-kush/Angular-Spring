package personapp.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import personapp.backend.entity.Person;

public interface PersonRepository extends JpaRepository<Person, Long> {
}
