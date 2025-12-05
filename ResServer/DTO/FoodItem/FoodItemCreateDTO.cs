using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.FoodItem
{
	public class FoodItemCreateDTO
	{
		[Required]
		[StringLength(100)]
		public string Name { get; set; }

		[Required]
		[StringLength(200)]
		public string Description { get; set; }

		[Required]
		public decimal Price { get; set; }

		[Required]
		public int Quantity { get; set; }

		[Required]
		public int SubcategoryId { get; set; }
	}
}
