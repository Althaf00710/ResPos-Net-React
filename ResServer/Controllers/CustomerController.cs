using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using ResServer.DTO.Customer;
using ResServer.DTO.CustomerAddressDTO;
using ResServer.DTO.Order;
using ResServer.DTO.OrderItem;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class CustomerController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;
		private readonly EmailService _emailService;
		private readonly IMemoryCache _memoryCache;

		public CustomerController(Dbconfig dbconfig, EmailService emailService, IMemoryCache memoryCache)
		{
			_dbconfig = dbconfig;
			_emailService = emailService;
			_memoryCache = memoryCache;
		}

        [HttpPost("Register")]
        public async Task<IActionResult> RegisterCustomer([FromBody] CustomerRegisterDTO customerDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Check if a customer with the same email or phone number already exists
            var existingCustomer = await _dbconfig.Customers
                .FirstOrDefaultAsync(c => c.Email == customerDto.Email || c.Phonenumber == customerDto.Phonenumber);

            if (existingCustomer != null)
            {
                // Determine the conflict type (email or phone number)
                var message = existingCustomer.Email == customerDto.Email
                    ? "Email already exists."
                    : "Phone number already exists.";

                return BadRequest(new { success = false, message });
            }

            // Map DTO to Customer model
            var customer = new Customer
            {
                Name = customerDto.Name,
                Phonenumber = customerDto.Phonenumber,
                Email = customerDto.Email,
                Addresses = new List<CustomerAddress>(),
                Orders = new List<Order>()
            };

            _dbconfig.Customers.Add(customer);
            await _dbconfig.SaveChangesAsync();

            return Ok(new { success = true, name = customer.Name });
        }




        [HttpGet]
		public ActionResult<IEnumerable<CustomerViewBillingDTO>> GetCustomers()
		{
			var customers = _dbconfig.Customers
				.Select(c => new CustomerViewBillingDTO
				{
					Id = c.Id,
					Name = c.Name,
					Phonenumber = c.Phonenumber
				})
				.ToList();

			return Ok(customers);
		}

        // GET: api/Customer
        [HttpGet("Orders")]
        public async Task<ActionResult<IEnumerable<CustomerViewDTO>>> GetCustomersOrders()
        {
            var customers = await _dbconfig.Customers
                .Include(c => c.Addresses)
                .Include(c => c.Orders)
                    .ThenInclude(o => o.OrderItems)
                        .ThenInclude(oi => oi.FoodItem) // Ensure to include FoodItem
                .Select(c => new CustomerViewDTO
                {
                    Id = c.Id,
                    Name = c.Name,
                    Phonenumber = c.Phonenumber,
                    Email = c.Email,
                    Addresses = c.Addresses.Select(a => new CustomerAddressViewDTO
                    {
                        Id = a.Id,
                        No = a.No,
                        Street = a.Street,
                        City = a.City
                    }).ToList(),
                    Orders = c.Orders.Select(o => new OrderViewDTO
                    {
                        Id = o.Id,
                        OrderDate = o.OrderDate,
                        OrderIdentifier = o.OrderIdentifier,
                        TotalAmount = o.Cash + o.Card + o.Deposit,
                        OrderMethod = o.OrderMethod,
                        OrderType = o.OrderType,
                        Status = o.Status,
                        OrderItems = o.OrderItems.Select(oi => new OrderItemDTO
                        {
                            OrderItemId = oi.OrderItemId,
                            FoodItemName = oi.FoodItem.Name, // New mapping for FoodItemName
                            Quantity = oi.Quantity,
                            Price = oi.Price
                        }).ToList()
                    }).ToList()
                })
                .ToListAsync();

            return customers;
        }


        // GET: api/Customer/5
        [HttpGet("{id}")]
		public async Task<ActionResult<CustomerViewDTO>> GetCustomer(int id)
		{
			var customer = await _dbconfig.Customers
				.Include(c => c.Addresses)
				.Include(c => c.Orders)
				.ThenInclude(o => o.OrderItems)
				.Select(c => new CustomerViewDTO
				{
					Id = c.Id,
					Name = c.Name,
					Phonenumber = c.Phonenumber,
					Email = c.Email,
					Addresses = c.Addresses.Select(a => new CustomerAddressViewDTO
					{
						Id = a.Id,
						No = a.No,
						Street = a.Street,
						City = a.City
					}).ToList(),
					Orders = c.Orders.Select(o => new OrderViewDTO
					{
						Id = o.Id,
						OrderDate = o.OrderDate,
						TotalAmount = o.Cash + o.Card + o.Deposit,
						Status = o.Status
					}).ToList()
				})
				.FirstOrDefaultAsync(c => c.Id == id);

			if (customer == null)
			{
				return NotFound();
			}

			return customer;
		}

        // POST: api/Customer
        [HttpPost]
        public async Task<ActionResult<CustomerViewDTO>> PostCustomer(CustomerCreateDTO customerCreateDTO)
        {
            // Check if a customer with the same email or phone number already exists
            var existingCustomer = await _dbconfig.Customers
                .FirstOrDefaultAsync(c => c.Email == customerCreateDTO.Email || c.Phonenumber == customerCreateDTO.Phonenumber);

            if (existingCustomer != null)
            {
                // Return a conflict response if a customer already exists
                return Conflict(new { message = "A customer with the same email or phone number already exists." });
            }

            // Create a new customer if none exists
            var customer = new Customer
            {
                Name = customerCreateDTO.Name,
                Phonenumber = customerCreateDTO.Phonenumber,
                Email = customerCreateDTO.Email,
                Addresses = customerCreateDTO.Addresses.Select(a => new CustomerAddress
                {
                    No = a.No,
                    Street = a.Street,
                    City = a.City
                }).ToList()
            };

            _dbconfig.Customers.Add(customer);
            await _dbconfig.SaveChangesAsync();

            var customerViewDTO = new CustomerViewDTO
            {
                Id = customer.Id,
                Name = customer.Name,
                Phonenumber = customer.Phonenumber,
                Email = customer.Email,
                Addresses = customer.Addresses.Select(a => new CustomerAddressViewDTO
                {
                    Id = a.Id,
                    No = a.No,
                    Street = a.Street,
                    City = a.City
                }).ToList(),
                Orders = new List<OrderViewDTO>() // No orders on creation
            };

            return CreatedAtAction(nameof(GetCustomer), new { id = customer.Id }, customerViewDTO);
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> PutCustomer(int id, CustomerRegisterDTO customerRegisterDTO)
        {
            var existingCustomer = await _dbconfig.Customers.FindAsync(id);

            if (existingCustomer == null)
            {
                return NotFound(new { success = false, message = "Customer not found." });
            }

            existingCustomer.Name = customerRegisterDTO.Name;
            existingCustomer.Phonenumber = customerRegisterDTO.Phonenumber;
            existingCustomer.Email = customerRegisterDTO.Email;

            _dbconfig.Entry(existingCustomer).State = EntityState.Modified;

            try
            {
                await _dbconfig.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!CustomerExists(id))
                {
                    return NotFound(new { success = false, message = "Customer not found after concurrency check." });
                }
                else
                {
                    throw; 
                }
            }

            return NoContent();
        }

        // DELETE: api/Customer/5
        [HttpDelete("{id}")]
		public async Task<IActionResult> DeleteCustomer(int id)
		{
			var customer = await _dbconfig.Customers.FindAsync(id);
			if (customer == null)
			{
				return NotFound();
			}

			_dbconfig.Customers.Remove(customer);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool CustomerExists(int id)
		{
			return _dbconfig.Customers.Any(e => e.Id == id);
		}

		// POST: api/Customer/SendOtp
		[HttpPost("SendOtp")]
		public async Task<IActionResult> SendOtp([FromBody] OtpRequestDTO otpRequest)
		{
			// Find customer by email
			var customer = await _dbconfig.Customers.FirstOrDefaultAsync(c => c.Email == otpRequest.Email);

			if (customer == null)
			{
				return NotFound(new { success = false, message = "Customer not found." });
			}

			// Generate a random OTP (6 digits)
			var random = new Random();
			var otp = random.Next(100000, 999999).ToString();

			// Store OTP in memory cache with expiration of 5 minutes
			var cacheKey = $"otp_{customer.Email}";
			_memoryCache.Set(cacheKey, otp, TimeSpan.FromMinutes(5));

			// Send OTP via email
			var subject = "Your KBC Order Site OTP Code";
			var body = $"Your OTP code is {otp}. It is valid for the next 5 minutes.";
			await _emailService.SendEmailAsync(customer.Email, subject, body);

			return Ok(new { success = true, message = "OTP sent to your email." });
		}

		// POST: api/Customer/VerifyOtp
		[HttpPost("VerifyOtp")]
		public async Task<IActionResult> VerifyOtp([FromBody] OtpVerifyDTO otpVerify)
		{
			// Find customer by email
			var customer = await _dbconfig.Customers.FirstOrDefaultAsync(c => c.Email == otpVerify.Email);

			if (customer == null)
			{
				return NotFound(new { success = false, message = "Customer not found." });
			}

			// Retrieve OTP from memory cache
			var cacheKey = $"otp_{customer.Email}";
			if (!_memoryCache.TryGetValue(cacheKey, out string cachedOtp))
			{
				return BadRequest(new { success = false, message = "OTP has expired or is invalid." });
			}

			// Check if the OTP is correct
			if (cachedOtp != otpVerify.Otp)
			{
				return BadRequest(new { success = false, message = "Invalid OTP." });
			}

			// If OTP is valid, return success with customer details
			return Ok(new { success = true, customerId = customer.Id, customerName = customer.Name });
		}

        [HttpGet("Account/{customerId}")]
        public async Task<IActionResult> GetCustomerAccountDetails(int customerId)
        {
            var customer = await _dbconfig.Customers
                .Include(c => c.Addresses)  
                .FirstOrDefaultAsync(c => c.Id == customerId);

            if (customer == null)
            {
                return NotFound(new { success = false, message = "Customer not found." });
            }

            // Check if Addresses is null or empty
            var customerAddresses = customer.Addresses ?? new List<CustomerAddress>();

            var customerDto = new CustomerViewAccountDTO
            {
                Name = customer.Name,
                Phonenumber = customer.Phonenumber,
                Email = customer.Email,
                Addresses = customerAddresses
            };

            return Ok(customerDto);
        }





    }
}
