using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RawPrint.NetStd;
using ResServer.DTO.Order;
using ResServer.DTO.OrderItem;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class OrderController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public OrderController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutOrder(int id, Order order)
		{
			if (id != order.Id)
			{
				return BadRequest();
			}

			_dbconfig.Entry(order).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!OrderExists(id))
				{
					return NotFound();
				}
				else
				{
					throw;
				}
			}

			return NoContent();
		}

        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] OrderCreateDTO orderCreateDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Calculate the subtotal
            decimal subTotal = orderCreateDto.OrderItems.Sum(item => item.Price * item.Quantity);

            // Create the Order entity
            var order = new Order
            {
                OrderDate = DateTime.Now,
                CustomerId = orderCreateDto.CustomerId,
                Cash = orderCreateDto.Cash,
                Card = orderCreateDto.Card,
                Deposit = orderCreateDto.Deposit,
                Status = orderCreateDto.Status,
                Notice = orderCreateDto.Notice,
                OrderType = orderCreateDto.OrderType,
                OrderMethod = orderCreateDto.OrderMethod,
                SubTotal = subTotal,
                ServiceCharge = orderCreateDto.ServiceCharge,
                DeliveryFee = orderCreateDto.DeliveryFee,
                OrderItems = orderCreateDto.OrderItems.Select(item => new OrderItem
                {
                    FoodItemId = item.FoodItemId,
                    Quantity = item.Quantity,
                    Price = item.Price
                }).ToList()
            };

            // Add the order to the database but don't save it yet
            _dbconfig.Orders.Add(order);

            try
            {
                // Save the order to generate the Id
                await _dbconfig.SaveChangesAsync();

                // Generate OrderIdentifier using the format OYYYYMMDDId
                string todayDate = DateTime.Now.ToString("yyyyMMdd");
                order.OrderIdentifier = $"O{todayDate}{order.Id}";

                // Update the order with the generated OrderIdentifier
                _dbconfig.Entry(order).Property(o => o.OrderIdentifier).IsModified = true;

                // Check if CustomerAddressId is provided (not zero)
                if (orderCreateDto.CustomerAddressId != 0)
                {
                    // Ensure CustomerAddressId exists
                    var customerAddressExists = await _dbconfig.CustomerAddresses
                        .AnyAsync(ca => ca.Id == orderCreateDto.CustomerAddressId);

                    if (!customerAddressExists)
                    {
                        return BadRequest("Invalid CustomerAddressId.");
                    }

                    // Create and associate the delivery address
                    var deliveryAddress = new DeliveryAddress
                    {
                        OrderId = order.Id, // Associate with the created order
                        CustomerAddressId = orderCreateDto.CustomerAddressId
                    };

                    _dbconfig.DeliveryAddress.Add(deliveryAddress);
                }

                // Save changes once (for both OrderIdentifier and DeliveryAddress)
                await _dbconfig.SaveChangesAsync();
            }
            catch (DbUpdateException ex)
            {
                var innerExceptionMessage = ex.InnerException?.Message ?? ex.Message;
                return StatusCode(StatusCodes.Status500InternalServerError, new { error = innerExceptionMessage });
            }

            return CreatedAtAction(nameof(GetOrderById), new { id = order.Id }, new
            {
                order.Id,
                order.OrderIdentifier,
                order.CustomerId,
                order.OrderDate,
                order.Status,
                order.SubTotal,
                order.ServiceCharge,
                order.DeliveryFee,
                order.OrderItems
            });
        }



        [HttpGet()]
        public async Task<IActionResult> GetOrdersBetweenDates(DateTime fromDate, DateTime toDate)
        {
            // Validate the date range (dates only, time is ignored)
            if (fromDate.Date > toDate.Date)
            {
                return BadRequest("The 'fromDate' cannot be greater than 'toDate'.");
            }

            // Filter orders by date range, comparing only the date part
            var orders = await _dbconfig.Orders
                .Where(o => o.OrderDate.Date >= fromDate.Date && o.OrderDate.Date <= toDate.Date)  // Compare only the date part
                .Include(o => o.Customer)  // Include customer details
                .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.FoodItem)  // Include the FoodItem for each OrderItem
                .Select(o => new OrderDetailedViewDTO
                {
                    Id = o.Id,
                    OrderIdentifier = o.OrderIdentifier,
                    OrderDate = o.OrderDate,
                    CustomerName = o.Customer.Name,
                    CustomerPhoneNumber = o.Customer.Phonenumber,
                    CustomerEmail = o.Customer.Email,
                    OrderItems = o.OrderItems.Select(oi => new OrderItemDTO
                    {
                        FoodItemName = oi.FoodItem.Name,  // Accessing FoodItem.Name
                        Price = oi.Price,
                        Quantity = oi.Quantity
                    }).ToList(),
                    SubTotal = o.SubTotal,
                    ServiceCharge = o.ServiceCharge ?? 0,  // Default to 0 if null
                    DeliveryFee = o.DeliveryFee,
                    Total = o.SubTotal +
                        (o.SubTotal * (o.ServiceCharge ?? 0)) + 
                        (o.SubTotal * (o.DeliveryFee.HasValue ? (o.DeliveryFee.Value / 100) : 0)),
                    Status = o.Status,
                    OrderType = o.OrderType.ToString(),
                    OrderMethod = o.OrderMethod.ToString(),
                    Notice = o.Notice
                })
                .ToListAsync();

            if (orders == null || !orders.Any())
            {
                return NotFound("No orders found within the specified date range.");
            }

            return Ok(orders);
        }


        [HttpPatch("updateStatus/{id}")]
		public async Task<IActionResult> PatchOrderStatus(int id, [FromBody] string status)
		{
			// Validate the status value (you may want to add more checks depending on your business logic)
			if (string.IsNullOrWhiteSpace(status))
			{
				return BadRequest("Status cannot be empty.");
			}

			// Find the order by ID
			var order = await _dbconfig.Orders.FindAsync(id);
			if (order == null)
			{
				return NotFound("Order not found.");
			}

			// Update the status field
			order.Status = status;

			// Mark the status as modified in the context to avoid updating the whole entity
			_dbconfig.Entry(order).Property(o => o.Status).IsModified = true;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!_dbconfig.Orders.Any(o => o.Id == id))
				{
					return NotFound("Order not found.");
				}
				else
				{
					throw; // Let the exception bubble up if something else goes wrong
				}
			}

			return NoContent();
		}


		[HttpGet("{id}")]
		public async Task<ActionResult<Order>> GetOrderById(int id)
		{
			var order = await _dbconfig.Orders
				.Include(o => o.OrderItems)
				.ThenInclude(oi => oi.FoodItem)
				.FirstOrDefaultAsync(o => o.Id == id);

			if (order == null)
			{
				return NotFound("Order not found.");
			}

			return Ok(order);
		}

		[HttpGet("TotalPayments")]
		public async Task<ActionResult<OrderPaymentDTO>> GetTotalPayments([FromQuery] DateTime fromDate, [FromQuery] DateTime toDate)
		{
			// Validate the date range
			if (fromDate > toDate)
			{
				return BadRequest("The fromDate cannot be greater than the toDate.");
			}

			// Query orders between the specified date range and status "Done"
			var orders = await _dbconfig.Orders
				.Where(order => order.OrderDate.Date >= fromDate.Date && order.OrderDate.Date <= toDate.Date && order.Status == "Done")
				.ToListAsync();

			// Sum payments made by cash, card, and deposit
			var totalCash = orders.Sum(order => order.Cash);
			var totalCard = orders.Sum(order => order.Card);
			var totalDeposit = orders.Sum(order => order.Deposit);

			// Create a summary DTO to return the results
			var paymentSummary = new OrderPaymentDTO
			{
				TotalCash = totalCash,
				TotalCard = totalCard,
				TotalDeposit = totalDeposit
			};

			return Ok(paymentSummary);
		}


		[HttpGet("ordersToday")]
		public async Task<ActionResult<int>> GetOrdersTakenToday()
		{
			// Get today's date
			var today = DateTime.Today;

			// Count the orders where the order date is equal to today's date and status is "Done"
			var orderCount = await _dbconfig.Orders
				.Where(o => o.OrderDate.Date == today && o.Status == "Done")
				.CountAsync();

			return Ok(orderCount);
		}


		//TODO
		private void PrintBill(Order order)
		{
			// Eager load the related FoodItem entities
			var orderWithItems = _dbconfig.Orders
				.Include(o => o.OrderItems)
				.ThenInclude(oi => oi.FoodItem)
				.FirstOrDefault(o => o.Id == order.Id);

			if (orderWithItems == null)
			{
				throw new InvalidOperationException("Order not found.");
			}

			// Replace with your actual printer name
			string printerName = "Name";

			// Create a simple text-based bill
			string billText = GenerateBillText(orderWithItems);

			// Print using RawPrint
			try
			{
				var printer = new Printer();
				printer.PrintRawStream(printerName, new MemoryStream(System.Text.Encoding.UTF8.GetBytes(billText)), "Order Bill", false);
			}
			catch (Exception ex)
			{
				// Handle printing errors
				Console.WriteLine("Error printing bill: " + ex.Message);
			}
		}


		private string GenerateBillText(Order order)
		{
			var bill = new System.Text.StringBuilder();
			bill.AppendLine("---- Order Bill ----");
			bill.AppendLine($"Order ID: {order.Id}");
			bill.AppendLine($"Date: {order.OrderDate}");
			bill.AppendLine($"Customer ID: {order.CustomerId}");
			bill.AppendLine("---------------------");
			foreach (var item in order.OrderItems)
			{
				bill.AppendLine($"{item.FoodItem.Name} - Qty: {item.Quantity} - Price: {item.Price}");
			}
			bill.AppendLine("---------------------");
			bill.AppendLine($"SubTotal: {order.SubTotal:C}");
			bill.AppendLine($"Service Charge: {order.ServiceCharge * 100}%");
			bill.AppendLine($"Delivery Fee: {order.DeliveryFee:C}");
			bill.AppendLine($"Total: {(order.SubTotal + (order.SubTotal * order.ServiceCharge) + order.DeliveryFee):C}");
			bill.AppendLine("---------------------");
			bill.AppendLine("Thank you for your order!");

			return bill.ToString();
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteOrder(int id)
		{
			var order = await _dbconfig.Orders.FindAsync(id);
			if (order == null)
			{
				return NotFound();
			}

			_dbconfig.Orders.Remove(order);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool OrderExists(int id)
		{
			return _dbconfig.Orders.Any(e => e.Id == id);
		}

		[HttpGet("customer/{customerId}")]
		public async Task<IActionResult> GetCustomerOrders(int customerId)
		{
			var customerOrders = await _dbconfig.Orders
				.Where(o => o.CustomerId == customerId)
				.Include(o => o.OrderItems)
					.ThenInclude(oi => oi.FoodItem)  
				.Select(o => new OrderCustomerViewDTO
				{
					OrderIdentifier = o.OrderIdentifier,
					OrderDate = o.OrderDate,
					OrderItems = o.OrderItems.Select(oi => new OrderItemDTO
					{
						FoodItemName = oi.FoodItem.Name,
						Price = oi.Price,
						Quantity = oi.Quantity
					}).ToList(),
                    Total = o.SubTotal
						+ (o.SubTotal * (o.ServiceCharge ?? 0) / 100)
						+ (o.SubTotal * (o.DeliveryFee ?? 0) / 100),  
					Status = o.Status,
					OrderType = o.OrderType.ToString()
				})
				.ToListAsync();

			if (customerOrders == null || !customerOrders.Any())
			{
				return NotFound(new { success = false, message = "No orders found for this customer." });
			}

			return Ok(customerOrders);
		}

        private decimal GetTotalOfTodayDoneOrders()
        {
            DateTime today = DateTime.Today;

            var todayDoneOrders = _dbconfig.Orders
                .Where(o => o.OrderDate.Date == today && o.Status == "Done")
                .ToList();

            decimal total = todayDoneOrders.Sum(o =>
                o.SubTotal +
                (o.SubTotal * (o.ServiceCharge ?? 0)) +   
                (o.SubTotal * (o.DeliveryFee ?? 0) / 100) 
            );

            return total;
        }

        // GET: api/orders/today-done-total
        [HttpGet("today-done-total")]
        public async Task<IActionResult> GetTodayDoneTotal()
        {
            try
            {
                decimal total = GetTotalOfTodayDoneOrders();
                return Ok(total);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("top-5-foods-today")]
        public IActionResult GetTop5FoodsToday()
        {
            DateTime today = DateTime.Today;

            var top5Foods = _dbconfig.Orders
                .Where(o => o.OrderDate.Date == today)          
                .SelectMany(o => o.OrderItems)                  
                .GroupBy(oi => oi.FoodItemId)                   
                .Select(group => new
                {
                    FoodItemId = group.Key,
                    FoodItemName = group.First().FoodItem.Name,  
                    Quantity = group.Sum(oi => oi.Quantity)     
                })
                .OrderByDescending(f => f.Quantity)              
                .Take(5)                                       
                .ToList();

            if (top5Foods.Count == 0)
            {
                return Ok(new List<object>());
            }

            return Ok(top5Foods);
        }

        [HttpGet("orders-total-by-type")]
        public IActionResult GetTotalByOrderTypeToday()
        {
            DateTime today = DateTime.Today;

            var totalByOrderType = Enum.GetValues(typeof(OrderType))    
                .Cast<OrderType>()
                .Select(orderType => new
                {
                    OrderType = orderType.ToString(),                        
                    TotalAmount = _dbconfig.Orders
                        .Where(o => o.OrderDate.Date == today && o.OrderType == orderType)
                        .Sum(o => (decimal?)o.SubTotal) ?? 0                 
                })
                .ToList();

            // Return the totals by order type
            return Ok(totalByOrderType);
        }

        [HttpGet("orders-today-not-done")]
        public async Task<IActionResult> GetTodayNotDoneOrders()
        {
            // Get today's date
            DateTime today = DateTime.Today;

            // Query the orders where OrderDate is today and Status is not "Done"
            var orders = await _dbconfig.Orders
                .Where(o => o.OrderDate.Date == today && o.Status != "Done")
                .Select(o => new
                {
                    o.OrderIdentifier,
                    CustomerName = o.Customer.Name,
                    Total = o.SubTotal +
                            (o.ServiceCharge.HasValue ? (o.ServiceCharge.Value * o.SubTotal / 100) : 0) +
                            (o.DeliveryFee.HasValue ? (o.DeliveryFee.Value * o.SubTotal / 100) : 0),
                    OrderedTime = o.OrderDate,
                    o.Status
                })
                .ToListAsync();

            if (orders == null || !orders.Any())
            {
                return NotFound("No orders found for today with a status other than 'Done'.");
            }

            return Ok(orders);
        }


    }
}
