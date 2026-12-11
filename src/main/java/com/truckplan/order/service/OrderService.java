package com.truckplan.order.service;

import com.truckplan.company.entity.Company;
import com.truckplan.customer.entity.Customer;
import com.truckplan.customer.repository.CustomerRepository;
import com.truckplan.order.dto.OrderRequest;
import com.truckplan.order.dto.OrderResponse;
import com.truckplan.order.entity.Order;
import com.truckplan.order.repository.OrderRepository;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    private static final Set<String> ALLOWED_STATUSES = Set.of(
            "PENDING",
            "ASSIGNED",
            "IN_TRANSIT",
            "DELIVERED",
            "CANCELLED"
    );

    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders(String username) {

        Company company = getCompany(username);

        return orderRepository
                .findAllByCompany_IdOrderByCreatedAtDesc(company.getId())
                .stream()
                .map(OrderResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long orderId, String username) {

        Company company = getCompany(username);

        return OrderResponse.from(
                findOrder(orderId, company.getId())
        );
    }

    public OrderResponse createOrder(
            OrderRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);
        Customer customer = findCustomer(
                request.getCustomerId(),
                company.getId()
        );

        Order order = new Order();

        order.setCompany(company);
        order.setCustomer(customer);
        order.setOrderNumber(generateOrderNumber());
        order.setStatus("PENDING");

        applyRequest(order, request);

        return OrderResponse.from(orderRepository.save(order));
    }

    public OrderResponse updateOrder(
            Long orderId,
            OrderRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        Order order = findOrder(orderId, company.getId());

        Customer customer = findCustomer(
                request.getCustomerId(),
                company.getId()
        );

        order.setCustomer(customer);

        applyRequest(order, request);

        return OrderResponse.from(orderRepository.save(order));
    }

    public OrderResponse updateOrderStatus(
            Long orderId,
            String status,
            String username
    ) {

        Company company = getCompany(username);
        Order order = findOrder(orderId, company.getId());

        String normalizedStatus = clean(status);

        if (normalizedStatus == null
                || !ALLOWED_STATUSES.contains(normalizedStatus.toUpperCase())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid order status"
            );
        }

        order.setStatus(normalizedStatus.toUpperCase());

        return OrderResponse.from(orderRepository.save(order));
    }

    public void deleteOrder(Long orderId, String username) {

        Company company = getCompany(username);

        Order order = findOrder(orderId, company.getId());

        orderRepository.delete(order);
    }

    private Company getCompany(String username) {

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Authenticated user not found"
                        )
                );

        Company company = user.getCompany();

        if (company == null) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "User is not associated with a company"
            );
        }

        return company;
    }

    private Order findOrder(Long orderId, Long companyId) {

        return orderRepository
                .findByIdAndCompany_Id(orderId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Order not found"
                        )
                );
    }

    private Customer findCustomer(Long customerId, Long companyId) {

        if (customerId == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Customer is required"
            );
        }

        return customerRepository
                .findByIdAndCompany_Id(customerId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Customer not found"
                        )
                );
    }

    private void validateRequest(OrderRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Order request is required"
            );
        }

        if (request.getCustomerId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Customer is required"
            );
        }

        if (clean(request.getCommodity()) == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Commodity is required"
            );
        }

        if (request.getFreightWeight() == null
                || request.getFreightWeight().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Freight weight must be greater than zero"
            );
        }

        if (request.getQuantity() == null || request.getQuantity() < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Quantity must be at least 1"
            );
        }

        if (request.getFreightRate() == null
                || request.getFreightRate().compareTo(BigDecimal.ZERO) < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Freight rate cannot be negative"
            );
        }

        if (request.getPickupDate() == null
                || request.getDeliveryDate() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Pickup date and delivery date are required"
            );
        }

        if (request.getDeliveryDate().isBefore(request.getPickupDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Delivery date cannot be earlier than pickup date"
            );
        }
    }

    private void applyRequest(Order order, OrderRequest request) {

        order.setCommodity(request.getCommodity().trim());
        order.setFreightWeight(request.getFreightWeight());
        order.setQuantity(request.getQuantity());
        order.setFreightRate(request.getFreightRate());
        order.setPickupDate(request.getPickupDate());
        order.setDeliveryDate(request.getDeliveryDate());
        order.setSpecialInstructions(
                clean(request.getSpecialInstructions())
        );
    }

    private String generateOrderNumber() {

        String orderNumber;

        do {
            orderNumber = "ORD-" + UUID.randomUUID()
                    .toString()
                    .substring(0, 8)
                    .toUpperCase();
        } while (orderRepository.existsByOrderNumber(orderNumber));

        return orderNumber;
    }

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }
}