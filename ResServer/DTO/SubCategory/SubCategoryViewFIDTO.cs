using ResServer.DTO.FoodItem;

namespace ResServer.DTO.SubCategory
{
	public class SubCategoryViewFIDTO
	{
		public int Id { get; set; }
		public string Name { get; set; }
		public List<FoodItemViewFIDTO> FoodItems { get; set; }
	}
}
