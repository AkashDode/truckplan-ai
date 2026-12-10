package com.truckplan.customer.service;

import com.truckplan.company.entity.Company;
import com.truckplan.customer.dto.CustomerRequest;
import com.truckplan.customer.dto.CustomerResponse;
import com.truckplan.customer.entity.Customer;
import com.truckplan.customer.repository.CustomerRepository;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    public List<CustomerResponse> getAllCustomers(String username) {

        Company company = getCompany(username);

        return customerRepository
                .findAllByCompany_IdOrderByCreatedAtDesc(company.getId())
                .stream()
                .map(CustomerResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public CustomerResponse getCustomerById(
            Long customerId,
            String username
    ) {

        Company company = getCompany(username);

        Customer customer = findCustomer(
                customerId,
                company.getId()
        );

        return CustomerResponse.from(customer);
    }

    public CustomerResponse createCustomer(
            CustomerRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        Customer customer = new Customer();

        customer.setCompany(company);

        applyRequest(customer, request);

        Customer savedCustomer =
                customerRepository.save(customer);

        return CustomerResponse.from(savedCustomer);
    }

    public CustomerResponse updateCustomer(
            Long customerId,
            CustomerRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        Customer customer = findCustomer(
                customerId,
                company.getId()
        );

        applyRequest(customer, request);

        Customer updatedCustomer =
                customerRepository.save(customer);

        return CustomerResponse.from(updatedCustomer);
    }

    public void deleteCustomer(
            Long customerId,
            String username
    ) {

        Company company = getCompany(username);

        Customer customer = findCustomer(
                customerId,
                company.getId()
        );

        customerRepository.delete(customer);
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

    private Customer findCustomer(
            Long customerId,
            Long companyId
    ) {

        return customerRepository
                .findByIdAndCompany_Id(customerId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Customer not found"
                        )
                );
    }

    private void validateRequest(CustomerRequest request) {

        if (request == null
                || request.getCustomerName() == null
                || request.getCustomerName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Customer name is required"
            );
        }
    }

    private void applyRequest(
            Customer customer,
            CustomerRequest request
    ) {

        customer.setCustomerName(
                request.getCustomerName().trim()
        );

        customer.setContactPerson(clean(request.getContactPerson()));
        customer.setEmail(clean(request.getEmail()));
        customer.setPhone(clean(request.getPhone()));
        customer.setAddress(clean(request.getAddress()));
    }

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }
}