
package CutBookBackend.controller;

import CutBookBackend.entity.Customer;
import CutBookBackend.service.CustomerService;

import java.util.Map;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = {"http://localhost:5173", "https://cutbook-frontend.onrender.com"}, allowCredentials = "true")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> registerCustomer(
            @RequestBody Customer customer) {
        try {
            customerService.registerCustomer(customer);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Customer registered successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginCustomer(
            @RequestBody Map<String, String> loginData,
            HttpSession session) {

        try {
            String email = loginData.get("email");
            String password = loginData.get("password");

            if (email == null || password == null ||
                    email.isBlank() || password.isBlank()) {
                return ResponseEntity.badRequest()
                        .body("Email and password are required.");
            }

            Customer customer =
                    customerService.loginCustomer(email, password);

            session.setAttribute("customerId", customer.getId());
            session.setAttribute("customerEmail", customer.getEmail());

            Map<String, Object> response = Map.of(
                    "id", customer.getId(),
                    "fullName", customer.getFullName(),
                    "email", customer.getEmail(),
                    "phone", customer.getPhone()
            );

            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password.");
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logoutCustomer(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok("Logged out successfully.");
    }
}
