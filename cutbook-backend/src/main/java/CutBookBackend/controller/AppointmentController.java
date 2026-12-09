package CutBookBackend.controller;

import CutBookBackend.entity.Appointment;
import CutBookBackend.repository.AppointmentRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = {"http://localhost:5173", "https://cutbook-frontend.onrender.com"}, allowCredentials = "true")
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;

    public AppointmentController(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody Appointment appointment, HttpSession session) {
        if (appointment.getCustomerName() == null ||
            appointment.getPhone() == null ||
            appointment.getService() == null ||
            appointment.getAppointmentDate() == null ||
            appointment.getAppointmentTime() == null) {
            return ResponseEntity.badRequest().body("Please provide all appointment details.");
        }

        Object email = session.getAttribute("customerEmail");
        if (email != null) {
            appointment.setCustomerEmail(email.toString());
        }

        appointment.setStatus("PENDING");
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAppointment);
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyAppointments(HttpSession session) {
        Object email = session.getAttribute("customerEmail");
        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please log in to view your appointments.");
        }
        return ResponseEntity.ok(appointmentRepository.findByCustomerEmail(email.toString()));
    }

    @GetMapping
    public ResponseEntity<?> getAppointments() {
        return ResponseEntity.ok(appointmentRepository.findAll());
    }

    @PutMapping("/{id}/complete")
    public ResponseEntity<?> completeAppointment(@PathVariable Long id) {
        return appointmentRepository.findById(id).map(appointment -> {
            appointment.setStatus("COMPLETED");
            return ResponseEntity.ok(appointmentRepository.save(appointment));
        }).orElseGet(() ->
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(null)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAppointment(@PathVariable Long id) {
        if (!appointmentRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Appointment not found.");
        }
        appointmentRepository.deleteById(id);
        return ResponseEntity.ok("Appointment cancelled successfully.");
    }
}
