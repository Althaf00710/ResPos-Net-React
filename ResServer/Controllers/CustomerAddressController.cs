using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.CustomerAddressDTO;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class CustomerAddressController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public CustomerAddressController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

        // GET: api/CustomerAddresses/{customerId}
        [HttpGet("{customerId}")]
        public async Task<IActionResult> GetCustomerAddresses(int customerId)
        {
            // Retrieve customer addresses for the given customerId
            var addresses = await _dbconfig.CustomerAddresses
                .Where(a => a.CustomerId == customerId)
                .Select(a => new CustomerAddressViewDTO
                {
                    Id = a.Id,
                    AddressName = a.AddressName,
                    No = a.No,
                    Street = a.Street,
                    City = a.City
                })
                .ToListAsync();

            if (addresses == null || addresses.Count == 0)
            {
                return NotFound(new { success = false, message = "No addresses found for this customer." });
            }

            return Ok(addresses);
        }

        // POST: api/CustomerAddresses
        [HttpPost]
        public async Task<IActionResult> CreateCustomerAddress([FromBody] CustomerAddressCreateDTO addressDTO)
        {
            // Validate the incoming DTO
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Find the customer by CustomerId to ensure the customer exists
            var customer = await _dbconfig.Customers.FindAsync(addressDTO.CustomerId);
            if (customer == null)
            {
                return NotFound(new { success = false, message = "Customer not found." });
            }

            // Map DTO to model
            var customerAddress = new CustomerAddress
            {
                CustomerId = addressDTO.CustomerId,
                AddressName = addressDTO.AddressName,
                No = addressDTO.No,
                Street = addressDTO.Street,
                City = addressDTO.City
            };

            // Add the new customer address to the database
            _dbconfig.CustomerAddresses.Add(customerAddress);
            await _dbconfig.SaveChangesAsync();

            // Return a response with the newly created address
            return CreatedAtAction(nameof(GetCustomerAddress), new { id = customerAddress.Id }, customerAddress);
        }

        // GET: api/CustomerAddresses/{id}
        [HttpGet("address/{id}")]
        public async Task<IActionResult> GetCustomerAddress(int id)
        {
            var address = await _dbconfig.CustomerAddresses.FindAsync(id);
            if (address == null)
            {
                return NotFound();
            }

            var addressDTO = new CustomerAddressViewDTO
            {
                Id = address.Id,
                AddressName = address.AddressName,
                No = address.No,
                Street = address.Street,
                City = address.City
            };

            return Ok(addressDTO);
        }

        // PUT: api/CustomerAddresses/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCustomerAddress(int id, [FromBody] CustomerAddressViewDTO addressDTO)
        {
            // Validate the incoming DTO
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var customerAddress = await _dbconfig.CustomerAddresses.FindAsync(id);
            if (customerAddress == null)
            {
                return NotFound(new { success = false, message = "Address not found." });
            }

            // Update the existing address with new data from DTO
            customerAddress.AddressName = addressDTO.AddressName;
            customerAddress.No = addressDTO.No;
            customerAddress.Street = addressDTO.Street;
            customerAddress.City = addressDTO.City;

            // Save the updated address to the database
            _dbconfig.CustomerAddresses.Update(customerAddress);
            await _dbconfig.SaveChangesAsync();

            // Return a success response
            return Ok(new { success = true, message = "Address updated successfully.", data = customerAddress });
        }

    }
}
