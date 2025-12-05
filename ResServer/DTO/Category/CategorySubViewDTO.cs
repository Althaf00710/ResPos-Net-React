using ResServer.DTO.SubCategory;

namespace ResServer.DTO.Category
{
	public class CategorySubViewDTO
	{
		public int Id { get; set; }

		public string Name { get; set; }

		public List<SubCategoryViewDTO> SubCategories { get; set; }
	}
}
