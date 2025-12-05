namespace ResServer.DTO.FoodItem
{
	public class FoodItemViewDTO
	{
		public int Id { get; set; }

		public string Name { get; set; }

		public string Description { get; set; }

		public decimal Price { get; set; }

		public decimal? SpecialPrice { get; set; }

		public bool Status { get; set; }

		public int Quantity { get; set; }

		public string ImageURL { get; set; }

		public int SubcategoryId { get; set; }

		public string SubcategoryName { get; set; } // Assuming you want to display the Subcategory name
	}
}
