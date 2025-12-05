using ResServer.DTO.SubCategory;

namespace ResServer.DTO.Category
{
	public class CategoryViewFIDTO
	{
		public int Id { get; set; }
		public string Name { get; set; }
		public List<SubCategoryViewFIDTO> SubCategories { get; set; }
	}
}
