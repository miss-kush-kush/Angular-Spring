package personapp.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import personapp.backend.entity.Person;
import personapp.backend.repository.PersonRepository;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/persons")
@CrossOrigin(
    origins = "http://localhost:53021",
    allowedHeaders = "*",
    methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.PUT,
        RequestMethod.DELETE,
        RequestMethod.OPTIONS
    }
)

public class PersonController {

    private final PersonRepository repository;

    public PersonController(PersonRepository repository) {
        this.repository = repository;
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<Person>> getAll() {
        return ResponseEntity.ok(repository.findAll());
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Person> getById(@PathVariable Long id) {
        Optional<Person> person = repository.findById(id);
        return person
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST
    @PostMapping
    public ResponseEntity<Person> create(@RequestBody Person person) {
        Person saved = repository.save(person);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT
    @PutMapping("/{id}")
    public ResponseEntity<Person> update(
        @PathVariable Long id,
        @RequestBody Person person
    ) {
        return repository.findById(id)
            .map(existing -> {
                existing.setFirstName(person.getFirstName());
                existing.setLastName(person.getLastName());
                existing.setAge(person.getAge());
                existing.setAddress(person.getAddress());
                repository.save(existing);
                return ResponseEntity.ok(existing);
            })
            .orElse(ResponseEntity.notFound().build());
        }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
