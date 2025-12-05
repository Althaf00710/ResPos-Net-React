using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.OrderItem
{
	public class OrderItemCreateDTO
	{
		[Required]
		public int FoodItemId { get; set; }  // ID of the food item

		[Required]
		public int Quantity { get; set; }  // Quantity of the food item

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Price { get; set; }  // Price of the food item
	}
}
